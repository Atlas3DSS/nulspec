import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import data from "@/site-data/failed-reports.json";

// The pages are rendered from site-data/failed-reports.json alone, so a report is added or removed
// by replacing that file and the Markdown it points to. scripts/validate-failed-reports.mjs is the
// schema; these label tables must list the same values it accepts.
export const OUTCOME_LABELS = {
  failed: "Failed",
  null_result: "Null result",
  not_reproduced: "Not reproduced",
  partially_reproduced: "Partially reproduced",
  inconclusive: "Inconclusive",
  withdrawn: "Withdrawn",
  rejected_at_intake: "Rejected at intake",
} as const;

export const RECORD_TYPE_LABELS = {
  completed_study: "Completed study",
  pilot_superseded_by_study: "Pilot run, superseded by the study",
  judge_audit: "Audit of our own judge",
  refusal_record: "Review refusal record",
  intake_rejection: "Intake rejection, not a study verdict",
} as const;

export type Outcome = keyof typeof OUTCOME_LABELS;
export type RecordType = keyof typeof RECORD_TYPE_LABELS;

export type ReportSource =
  | { public_url: string; sha256: string }
  | { public_path: string; sha256: string };

export type FailedReport = {
  id: string;
  title: string;
  date: string;
  area: string;
  record_type: RecordType;
  outcome: Outcome;
  one_line: string;
  what_we_learned: string;
  numbers: { label: string; value: string }[];
  source: ReportSource;
  body_md: string;
};

export type Lesson = {
  id: string;
  statement: string;
  from_reports: string[];
};

type FailedReportsDoc = {
  generated_utc: string;
  source_note: string;
  synthesis_md: string;
  reports: FailedReport[];
  lessons: Lesson[];
};

const doc = data as FailedReportsDoc;

export const reports = [...doc.reports].sort((a, b) => b.date.localeCompare(a.date));
export const lessons = doc.lessons;
export const compiledOn = doc.generated_utc.slice(0, 10);
export const sourceNote = doc.source_note;
export const synthesisPath = doc.synthesis_md;

export function reportById(id: string) {
  return doc.reports.find((report) => report.id === id);
}

export function lessonsFor(reportId: string) {
  return doc.lessons.filter((lesson) => lesson.from_reports.includes(reportId));
}

export function areaLabel(area: string) {
  return area.replaceAll("-", " ");
}

// Markdown bodies are read while the page is prerendered; every route that calls this is static.
export function readMarkdown(repoPath: string) {
  return readFileSync(resolve(process.cwd(), repoPath), "utf8");
}

export function sourceHref(source: ReportSource) {
  return "public_url" in source
    ? source.public_url
    : `https://github.com/Atlas3DSS/nulspec/blob/main/${source.public_path}`;
}

export function sourceName(source: ReportSource) {
  if ("public_path" in source) return source.public_path;
  return source.public_url.replace(/^https:\/\/github\.com\/[^/]+\/[^/]+\/blob\/[^/]+\//, "");
}
