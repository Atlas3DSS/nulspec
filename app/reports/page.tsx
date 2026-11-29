import type { Metadata } from "next";
import Link from "next/link";
import { ReportNumbers, ReportSourceLine, ReportTags } from "@/components/report-bits";
import { SiteFoot } from "@/components/site-foot";
import { SiteTop } from "@/components/site-top";
import {
  OUTCOME_LABELS,
  RECORD_TYPE_LABELS,
  compiledOn,
  lessons,
  reports,
  sourceNote,
  type Outcome,
  type RecordType,
} from "@/lib/failed-reports";

export const dynamic = "force-static";

const description =
  "What did not work at NULSPEC: partial and null reproductions, failures in our own tooling, and papers turned away before any compute was spent.";

export const metadata: Metadata = {
  title: "Failed reports",
  description,
  alternates: { canonical: "/reports/" },
  openGraph: { title: "Failed reports", description, url: "/reports/" },
};

function tally<Key extends string>(keys: Key[]) {
  const counts = new Map<Key, number>();
  for (const key of keys) counts.set(key, (counts.get(key) ?? 0) + 1);
  return [...counts.entries()];
}

export default function ReportsPage() {
  const byType = tally<RecordType>(reports.map((report) => report.record_type));
  const byOutcome = tally<Outcome>(reports.map((report) => report.outcome));
  return (
    <>
      <SiteTop />
      <main className="rep">
        <header className="rep-hero">
          <div className="rep-shell">
            <p className="eyebrow">Failed reports</p>
            <h1>
              What did not work, <span>written down.</span>
            </h1>
            <p className="rep-lede">
              Reproductions that held only in part, results that came back null, failures in our
              own tools, and papers we turned away before spending any compute. The entries are
              different kinds of record, and each one says which kind it is.
            </p>
            <div className="rep-actions">
              <Link className="atl-btn atl-btn--go" href="/learned/">
                What NUL has learned
              </Link>
            </div>
          </div>
        </header>

        <section className="rep-shell rep-summary" aria-label="Summary of the records">
          <div className="rep-summary__cell">
            <p className="rep-summary__figure">{reports.length}</p>
            <p className="rep-summary__label">records</p>
          </div>
          <div className="rep-summary__cell">
            <p className="rep-summary__head">By kind of record</p>
            <ul>
              {byType.map(([type, count]) => (
                <li key={type}>
                  <b>{count}</b> {RECORD_TYPE_LABELS[type]}
                </li>
              ))}
            </ul>
          </div>
          <div className="rep-summary__cell">
            <p className="rep-summary__head">By outcome</p>
            <ul>
              {byOutcome.map(([outcome, count]) => (
                <li key={outcome}>
                  <b>{count}</b> {OUTCOME_LABELS[outcome]}
                </li>
              ))}
            </ul>
          </div>
          <div className="rep-summary__cell">
            <p className="rep-summary__figure">{lessons.length}</p>
            <p className="rep-summary__label">
              <Link href="/learned/">lessons drawn from them</Link>
            </p>
          </div>
        </section>

        <section className="rep-shell rep-list" aria-label="All records, newest first">
          {reports.map((report) => (
            <article key={report.id} className="rep-card" id={report.id}>
              <ReportTags report={report} />
              <h2>
                <Link href={`/reports/${report.id}/`}>{report.title}</Link>
              </h2>
              <p className="rep-card__line">{report.one_line}</p>
              <ReportNumbers report={report} />
              <h3>What we learned</h3>
              <p>{report.what_we_learned}</p>
              <div className="rep-card__foot">
                <Link className="rep-card__more" href={`/reports/${report.id}/`}>
                  Read the full record <span aria-hidden="true">→</span>
                </Link>
                <ReportSourceLine report={report} />
              </div>
            </article>
          ))}
        </section>

        <p className="rep-shell rep-note">
          Compiled {compiledOn}. {sourceNote}
        </p>
      </main>
      <SiteFoot />
    </>
  );
}
