import { createHash } from "node:crypto";
import { readFile, readdir } from "node:fs/promises";
import { resolve } from "node:path";

// Schema for site-data/failed-reports.json, the only input of /reports/ and /learned/. The label
// tables in lib/failed-reports.ts must list the same outcome and record_type values.
const root = process.cwd();
const dataPath = "site-data/failed-reports.json";
const reportsDirectory = "public/reports";
const outcomes = new Set([
  "failed",
  "null_result",
  "not_reproduced",
  "partially_reproduced",
  "inconclusive",
  "withdrawn",
  "rejected_at_intake",
]);
const recordTypes = new Set([
  "completed_study",
  "pilot_superseded_by_study",
  "judge_audit",
  "refusal_record",
  "intake_rejection",
]);
const forbidden =
  /quincy|labrun|devbox|wtatum|orwel|monkeypc|workboard|\/home\/|\/mnt\/|192\.168\.|\b10\.\d+\.\d+\.\d+\b|[\w.+-]+@[\w-]+\.[\w.]+/i;
const sha256Pattern = /^[0-9a-f]{64}$/;
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const errors = [];
const fail = (message) => errors.push(message);

const doc = JSON.parse(await readFile(resolve(root, dataPath), "utf8"));
const isText = (value) => typeof value === "string" && value.trim().length > 0;
const hasOnly = (object, keys, label) => {
  for (const key of Object.keys(object)) {
    if (!keys.includes(key)) fail(`${label} has an unknown field: ${key}`);
  }
};

hasOnly(doc, ["generated_utc", "source_note", "synthesis_md", "reports", "lessons"], dataPath);
if (Number.isNaN(Date.parse(doc.generated_utc))) fail("generated_utc is not a timestamp");
if (!isText(doc.source_note)) fail("source_note is empty");
if (!Array.isArray(doc.reports) || doc.reports.length === 0) fail("reports must be a non-empty array");
if (!Array.isArray(doc.lessons)) fail("lessons must be an array");

const markdownPaths = new Set();
const markdownPath = (value, label) => {
  if (!isText(value) || !/^public\/reports\/[a-z0-9-]+\.md$/.test(value)) {
    fail(`${label} must be a Markdown file directly under ${reportsDirectory}/`);
    return;
  }
  markdownPaths.add(value);
};
markdownPath(doc.synthesis_md, "synthesis_md");

const ids = new Set();
for (const report of doc.reports ?? []) {
  const label = `report ${report.id}`;
  hasOnly(
    report,
    [
      "id",
      "title",
      "date",
      "area",
      "record_type",
      "outcome",
      "one_line",
      "what_we_learned",
      "numbers",
      "source",
      "body_md",
    ],
    label,
  );
  if (!slugPattern.test(report.id ?? "") || ids.has(report.id)) fail(`bad or duplicate report id: ${report.id}`);
  ids.add(report.id);
  for (const key of ["title", "one_line", "what_we_learned"]) {
    if (!isText(report[key])) fail(`${label} has no ${key}`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(report.date ?? "") || Number.isNaN(Date.parse(report.date))) {
    fail(`${label} has a bad date`);
  }
  if (!slugPattern.test(report.area ?? "")) fail(`${label} has a bad area`);
  if (!outcomes.has(report.outcome)) fail(`${label} has an unknown outcome: ${report.outcome}`);
  if (!recordTypes.has(report.record_type)) {
    fail(`${label} has an unknown record_type: ${report.record_type}`);
  }
  // An intake rejection is a decision not to start, so it may not carry a study verdict, and the reverse.
  if ((report.record_type === "intake_rejection") !== (report.outcome === "rejected_at_intake")) {
    fail(`${label} mixes an intake rejection with a study outcome`);
  }
  if (!Array.isArray(report.numbers) || report.numbers.length === 0) fail(`${label} has no numbers`);
  for (const entry of report.numbers ?? []) {
    if (!isText(entry.label) || !isText(entry.value)) fail(`${label} has an empty number entry`);
  }
  markdownPath(report.body_md, `${label} body_md`);

  const source = report.source ?? {};
  if (!sha256Pattern.test(source.sha256 ?? "")) fail(`${label} source has no sha256`);
  const hasUrl = typeof source.public_url === "string";
  const hasPath = typeof source.public_path === "string";
  if (hasUrl === hasPath) {
    fail(`${label} source needs exactly one of public_url and public_path`);
  } else if (hasUrl) {
    // A pinned commit is required so the recorded hash keeps describing the linked file.
    if (!/^https:\/\/github\.com\/Atlas3DSS\/[\w.-]+\/blob\/[0-9a-f]{40}\/\S+$/.test(source.public_url)) {
      fail(`${label} public_url must be a commit-pinned Atlas3DSS GitHub file`);
    }
  } else {
    if (source.public_path.startsWith("/") || source.public_path.includes("..")) {
      fail(`${label} public_path must stay inside the repository`);
    } else {
      const bytes = await readFile(resolve(root, source.public_path)).catch(() => null);
      if (!bytes) {
        fail(`${label} source file is missing: ${source.public_path}`);
      } else if (createHash("sha256").update(bytes).digest("hex") !== source.sha256) {
        fail(`${label} source file no longer matches its recorded sha256: ${source.public_path}`);
      }
    }
  }
}

const lessonIds = new Set();
for (const lesson of doc.lessons ?? []) {
  hasOnly(lesson, ["id", "statement", "from_reports"], `lesson ${lesson.id}`);
  if (!slugPattern.test(lesson.id ?? "") || lessonIds.has(lesson.id)) {
    fail(`bad or duplicate lesson id: ${lesson.id}`);
  }
  lessonIds.add(lesson.id);
  if (!isText(lesson.statement)) fail(`lesson ${lesson.id} has no statement`);
  if (!Array.isArray(lesson.from_reports) || lesson.from_reports.length === 0) {
    fail(`lesson ${lesson.id} cites no report`);
  }
  for (const reportId of lesson.from_reports ?? []) {
    if (!ids.has(reportId)) fail(`lesson ${lesson.id} cites an unknown report: ${reportId}`);
  }
}

if (forbidden.test(JSON.stringify(doc))) fail(`${dataPath} contains private infrastructure details`);

// Every Markdown file that would be deployed has to be referenced by the data, and must stay
// inside what lib/markdown.tsx renders.
const deployed = (await readdir(resolve(root, reportsDirectory)))
  .filter((name) => name.endsWith(".md"))
  .map((name) => `${reportsDirectory}/${name}`);
for (const path of deployed) {
  if (!markdownPaths.has(path)) fail(`${path} is not referenced by ${dataPath}`);
}
for (const path of markdownPaths) {
  const text = await readFile(resolve(root, path), "utf8").catch(() => null);
  if (text === null) {
    fail(`referenced Markdown file is missing: ${path}`);
    continue;
  }
  if (forbidden.test(text)) fail(`${path} contains private infrastructure details`);
  if (/<\/?[a-zA-Z!]/.test(text) || text.includes("![")) fail(`${path} contains raw HTML or an image`);
  if (/^```/m.test(text)) fail(`${path} contains a fenced code block, which the site does not render`);
  if (/[ \t]$/m.test(text)) fail(`${path} has trailing whitespace; end a line with a backslash for a hard break`);
  for (const [, url] of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (!url.startsWith("https://")) fail(`${path} links to a non-https target: ${url}`);
  }
}

if (errors.length > 0) {
  console.error(`failed reports data validation failed:\n${errors.join("\n")}`);
  process.exitCode = 1;
} else {
  console.log(
    `validated ${doc.reports.length} failed report(s), ${doc.lessons.length} lesson(s), ${markdownPaths.size} Markdown file(s)`,
  );
}
