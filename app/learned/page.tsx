import type { Metadata } from "next";
import Link from "next/link";
import { SiteFoot } from "@/components/site-foot";
import { SiteTop } from "@/components/site-top";
import {
  compiledOn,
  lessons,
  readMarkdown,
  reportById,
  reports,
  sourceNote,
  synthesisPath,
} from "@/lib/failed-reports";
import { Markdown } from "@/lib/markdown";

export const dynamic = "force-static";

const description =
  "Everything NULSPEC has learned so far from the work that failed, came back null, or held only in part.";

export const metadata: Metadata = {
  title: "What NUL has learned",
  description,
  alternates: { canonical: "/learned/" },
  openGraph: { title: "What NUL has learned", description, url: "/learned/" },
};

export default function LearnedPage() {
  return (
    <>
      <SiteTop />
      <main className="rep">
        <header className="rep-hero">
          <div className="rep-shell">
            <p className="eyebrow">Lessons</p>
            <h1>
              What NUL <span>has learned.</span>
            </h1>
            <p className="rep-lede">
              {lessons.length} lessons drawn from {reports.length} records of work that failed, came
              back null, or held only in part. Each lesson links to the records behind it.
            </p>
            <div className="rep-actions">
              <Link className="atl-btn atl-btn--go" href="/reports/">
                Read the failed reports
              </Link>
            </div>
          </div>
        </header>

        <section className="rep-shell" aria-labelledby="lessons-heading">
          <h2 className="rep-section-title" id="lessons-heading">
            The lessons
          </h2>
          <ol className="lesson-list">
            {lessons.map((lesson) => (
              <li key={lesson.id} className="lesson" id={lesson.id}>
                <p className="lesson__statement">{lesson.statement}</p>
                <p className="lesson__from">
                  From{" "}
                  {lesson.from_reports.map((reportId, index) => (
                    <span key={reportId}>
                      {index > 0 ? " · " : ""}
                      <Link href={`/reports/${reportId}/`}>
                        {reportById(reportId)?.title ?? reportId}
                      </Link>
                    </span>
                  ))}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section className="rep-shell" aria-labelledby="synthesis-heading">
          <h2 className="rep-section-title" id="synthesis-heading">
            The full account
          </h2>
          <div className="rep-panel rep-panel--body">
            <Markdown source={readMarkdown(synthesisPath)} headingOffset={2} />
          </div>
        </section>

        <p className="rep-shell rep-note">
          Compiled {compiledOn}. {sourceNote}
        </p>
      </main>
      <SiteFoot />
    </>
  );
}
