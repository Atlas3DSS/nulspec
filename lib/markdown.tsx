import type { ReactNode } from "react";

// A deliberately small Markdown renderer for the report files under public/reports. It builds React
// elements, never HTML strings, so report text cannot inject markup under the site's static CSP. It
// covers headings, paragraphs, rules, pipe tables, and ordered and bulleted lists with one nested
// level; inline code, bold, italic and https links. Anything else stops the build instead of being
// shown wrongly: scripts/validate-failed-reports.mjs applies the same limits before the build.

type Block =
  | { kind: "heading"; level: number; text: string }
  | { kind: "paragraph"; lines: string[] }
  | { kind: "rule" }
  | { kind: "table"; align: ("left" | "right" | "center")[]; head: string[]; rows: string[][] }
  | { kind: "list"; ordered: boolean; items: Block[][] };

const HEADING = /^(#{1,4})\s+(.*)$/;
const ORDERED = /^\d+\.\s+(.*)$/;
const BULLET = /^[-*]\s+(.*)$/;
const RULE = /^-{3,}$/;
const TABLE_DIVIDER = /^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)*\|?$/;

function splitRow(line: string) {
  const inner = line.trim().replace(/^\|/, "").replace(/\|$/, "");
  return inner.split(/(?<!\\)\|/).map((cell) => cell.trim().replaceAll("\\|", "|"));
}

function startsBlock(line: string) {
  return (
    HEADING.test(line) || ORDERED.test(line) || BULLET.test(line) || RULE.test(line) || line.startsWith("|")
  );
}

function parseBlocks(lines: string[]): Block[] {
  const blocks: Block[] = [];
  let index = 0;
  while (index < lines.length) {
    const line = lines[index];
    if (line.trim() === "") {
      index += 1;
      continue;
    }
    if (/^\s/.test(line)) {
      throw new Error(`unsupported indented Markdown block: ${line}`);
    }
    const heading = HEADING.exec(line);
    if (heading) {
      blocks.push({ kind: "heading", level: heading[1].length, text: heading[2].trim() });
      index += 1;
      continue;
    }
    if (RULE.test(line.trim())) {
      blocks.push({ kind: "rule" });
      index += 1;
      continue;
    }
    if (line.startsWith("|")) {
      const divider = lines[index + 1] ?? "";
      if (!TABLE_DIVIDER.test(divider.trim())) {
        throw new Error(`Markdown table has no divider row: ${line}`);
      }
      const head = splitRow(line);
      const align = splitRow(divider).map((cell) =>
        cell.startsWith(":") && cell.endsWith(":") ? "center" : cell.endsWith(":") ? "right" : "left",
      );
      const rows: string[][] = [];
      index += 2;
      while (index < lines.length && lines[index].startsWith("|")) {
        const row = splitRow(lines[index]);
        if (row.length !== head.length) {
          throw new Error(`Markdown table row has ${row.length} cells, expected ${head.length}`);
        }
        rows.push(row);
        index += 1;
      }
      blocks.push({ kind: "table", align, head, rows });
      continue;
    }
    const ordered = ORDERED.test(line);
    if (ordered || BULLET.test(line)) {
      const marker = ordered ? ORDERED : BULLET;
      const items: Block[][] = [];
      while (index < lines.length && marker.test(lines[index])) {
        const itemLines = [marker.exec(lines[index])![1]];
        index += 1;
        while (index < lines.length && (/^\s+\S/.test(lines[index]) || lines[index].trim() === "")) {
          if (lines[index].trim() === "") {
            // A blank line ends the item unless more of the same item follows it.
            if (!/^\s+\S/.test(lines[index + 1] ?? "")) break;
            itemLines.push("");
          } else {
            itemLines.push(lines[index]);
          }
          index += 1;
        }
        const continuation = itemLines.slice(1).filter((entry) => entry !== "");
        const indent = Math.min(...continuation.map((entry) => entry.length - entry.trimStart().length));
        items.push(
          parseBlocks([itemLines[0], ...itemLines.slice(1).map((entry) => entry.slice(indent))]),
        );
        while (index < lines.length && lines[index].trim() === "" && marker.test(lines[index + 1] ?? "")) {
          index += 1;
        }
      }
      blocks.push({ kind: "list", ordered, items });
      continue;
    }
    const paragraph: string[] = [];
    while (index < lines.length && lines[index].trim() !== "" && !(paragraph.length > 0 && startsBlock(lines[index]))) {
      paragraph.push(lines[index]);
      index += 1;
    }
    blocks.push({ kind: "paragraph", lines: paragraph });
  }
  return blocks;
}

const INLINE = /(`[^`]+`)|(\*\*[^*]+(?:\*[^*]+)*\*\*)|(\*[^*\s][^*]*\*)|(\[[^\]]+\]\([^)\s]+\))/;

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  if (/<\/?[a-zA-Z!]/.test(text) || text.includes("![")) {
    throw new Error(`Markdown contains raw HTML or an image, which this site does not render: ${text}`);
  }
  const nodes: ReactNode[] = [];
  let rest = text;
  let part = 0;
  while (rest.length > 0) {
    const match = INLINE.exec(rest);
    if (!match) {
      nodes.push(rest);
      break;
    }
    if (match.index > 0) nodes.push(rest.slice(0, match.index));
    const token = match[0];
    const key = `${keyPrefix}-${part}`;
    part += 1;
    if (match[1]) {
      nodes.push(<code key={key}>{token.slice(1, -1)}</code>);
    } else if (match[2]) {
      nodes.push(<strong key={key}>{renderInline(token.slice(2, -2), key)}</strong>);
    } else if (match[3]) {
      nodes.push(<em key={key}>{renderInline(token.slice(1, -1), key)}</em>);
    } else {
      const link = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(token)!;
      if (!link[2].startsWith("https://")) {
        throw new Error(`Markdown link is not https: ${link[2]}`);
      }
      nodes.push(
        <a key={key} href={link[2]}>
          {renderInline(link[1], key)}
        </a>,
      );
    }
    rest = rest.slice(match.index + token.length);
  }
  return nodes;
}

function renderBlock(block: Block, key: string, headingOffset: number): ReactNode {
  switch (block.kind) {
    case "heading": {
      const level = Math.min(block.level + headingOffset, 6);
      const Tag = `h${level}` as "h2" | "h3" | "h4" | "h5" | "h6";
      return <Tag key={key}>{renderInline(block.text, key)}</Tag>;
    }
    case "rule":
      return <hr key={key} />;
    case "paragraph":
      return (
        <p key={key}>
          {block.lines.flatMap((line, lineIndex) => {
            // A trailing backslash is a hard break; otherwise a line end is a space. The two-space
            // form is not supported because CI rejects trailing whitespace in every commit.
            const hardBreak = line.endsWith("\\");
            const nodes = renderInline(hardBreak ? line.slice(0, -1) : line.trimEnd(), `${key}-${lineIndex}`);
            if (lineIndex === block.lines.length - 1) return nodes;
            return [...nodes, hardBreak ? <br key={`${key}-${lineIndex}-br`} /> : " "];
          })}
        </p>
      );
    case "table":
      return (
        <div key={key} className="md__table" role="region" aria-label="Table" tabIndex={0}>
          <table>
            <thead>
              <tr>
                {block.head.map((cell, column) => (
                  <th key={column} scope="col" data-align={block.align[column]}>
                    {renderInline(cell, `${key}-h${column}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, column) => (
                    <td key={column} data-align={block.align[column]}>
                      {renderInline(cell, `${key}-r${rowIndex}c${column}`)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "list": {
      const Tag = block.ordered ? "ol" : "ul";
      return (
        <Tag key={key}>
          {block.items.map((item, itemIndex) => (
            <li key={itemIndex}>
              {item.map((child, childIndex) =>
                renderBlock(child, `${key}-i${itemIndex}-${childIndex}`, headingOffset),
              )}
            </li>
          ))}
        </Tag>
      );
    }
  }
}

type MarkdownProps = {
  source: string;
  // Added to each heading level so a file's own "#" title sits below the page's <h1>.
  headingOffset?: number;
};

export function Markdown({ source, headingOffset = 1 }: MarkdownProps) {
  const blocks = parseBlocks(source.replaceAll("\r\n", "\n").split("\n"));
  return <div className="md">{blocks.map((block, index) => renderBlock(block, `b${index}`, headingOffset))}</div>;
}
