import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ReportNumbers, ReportSourceLine, ReportTags } from "@/components/report-bits";
import { SiteFoot } from "@/components/site-foot";
import { SiteTop } from "@/components/site-top";
import { lessonsFor, readMarkdown, reportById, reports } from "@/lib/failed-reports";
import { Markdown } from "@/lib/markdown";

export const dynamic = "force-static";
export const dynamicParams = false;

type Params = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return reports.map((report) => ({ id: report.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const report = reportById(id);
  if (!report) return {};
  return {
    title: report.title,
    description: report.one_line,
    alternates: { canonical: `/reports/${report.id}/` },
    openGraph: { title: report.title, description: report.one_line, url: `/reports/${report.id}/` },
  };
}

export default async function ReportPage({ params }: Params) {
  const { id } = await params;
  const report = reportById(id);
  if (!report) notFound();
  const drawn = lessonsFor(report.id);
  // Several records can share one write-up file; say so instead of implying it is about this one alone.
  const sharedWith = reports.filter(
    (other) => other.id !== report.id && other.body_md === report.body_md,
  );
  return (
    <>
      <SiteTop />
      <main className="rep">
        <header className="rep-hero rep-hero--record">
          <div className="rep-shell">
            <p className="rep-back">
              <Link href="/reports/">
                <span aria-hidden="true">←</span> All failed reports
              </Link>
            </p>
            <ReportTags report={report} />
            <h1 className="rep-title">{report.title}</h1>
            <p className="rep-lede">{report.one_line}</p>
          </div>
        </header>

        <div className="rep-shell rep-record">
          <section className="rep-panel" aria-labelledby="numbers-heading">
            <h2 id="numbers-heading">The numbers</h2>
            <ReportNumbers report={report} />
            <ReportSourceLine report={report} />
          </section>

          <section className="rep-panel" aria-labelledby="learned-heading">
            <h2 id="learned-heading">What we learned</h2>
            <p>{report.what_we_learned}</p>
            {drawn.length > 0 ? (
              <>
                <h3>Lessons this record feeds</h3>
                <ul className="rep-lessons">
                  {drawn.map((lesson) => (
                    <li key={lesson.id}>
                      <Link href={`/learned/#${lesson.id}`}>{lesson.statement}</Link>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
          </section>

          <section className="rep-panel rep-panel--body" aria-labelledby="writeup-heading">
            <p className="eyebrow" id="writeup-heading">
              Full write-up
            </p>
            {sharedWith.length > 0 ? (
              <p className="rep-shared">
                This write-up also covers{" "}
                {sharedWith.map((other, index) => (
                  <span key={other.id}>
                    {index > 0 ? ", " : ""}
                    <Link href={`/reports/${other.id}/`}>{other.title}</Link>
                  </span>
                ))}
                .
              </p>
            ) : null}
            <Markdown source={readMarkdown(report.body_md)} />
          </section>
        </div>
      </main>
      <SiteFoot />
    </>
  );
}
