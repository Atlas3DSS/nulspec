import type { Metadata } from "next";
import Link from "next/link";
import { SiteFoot } from "@/components/site-foot";
import { SiteTop } from "@/components/site-top";
import {
  OPEN_FRONTIER_QUESTIONS,
  OPEN_QUESTIONS_REGISTRY,
  QUESTION_STATUS_LABELS,
  priorArtIssueUrl,
  questionReferenceAnchor,
  type TextSegment,
} from "@/lib/open-questions";
import { NULSPEC_ISSUES_URL } from "@/lib/sister-sites";
import styles from "./questions.module.css";

export const dynamic = "force-static";

const description =
  "Standalone registry of hard cross-domain questions NULSPEC does not know how to solve, with prior foundations, failed naive fixes, precedents, and verified citations.";

export const metadata: Metadata = {
  title: "Open frontier questions",
  description,
  alternates: { canonical: "/questions/" },
  openGraph: {
    title: "Open frontier questions",
    description,
    url: "/questions/",
  },
};

function renderSegments(segments: readonly TextSegment[], questionId: string) {
  return segments.map((segment, index) => {
    if (typeof segment === "string") {
      return <span key={index}>{segment}</span>;
    }
    if ("strong" in segment) {
      return <strong key={index}>{segment.strong}</strong>;
    }
    if ("em" in segment) {
      return <em key={index}>{segment.em}</em>;
    }
    if ("code" in segment) {
      return (
        <code key={index} className={styles.inlineCode}>
          {segment.code}
        </code>
      );
    }
    return (
      <a
        key={index}
        className={styles.inlineCite}
        href={`#${questionReferenceAnchor(questionId, segment.refId)}`}
      >
        {segment.cite}
      </a>
    );
  });
}

export default function QuestionsPage() {
  const questionCount = OPEN_FRONTIER_QUESTIONS.length;
  const questionCountLabel = questionCount === 1 ? "open question" : "open questions";

  return (
    <>
      <SiteTop />
      <main className="rep">
        <header className="rep-hero">
          <div className="rep-shell">
            <p className="eyebrow">Open frontier questions</p>
            <h1>
              What we do not <span>know how to solve.</span>
            </h1>
            <p className="rep-lede">{OPEN_QUESTIONS_REGISTRY.purpose}</p>
            <div className="rep-actions">
              <a
                className={`atl-btn atl-btn--go ${styles.externalBtn}`}
                href={priorArtIssueUrl()}
              >
                Point us to prior art <span aria-hidden="true">↗</span>
              </a>
              <Link className={`atl-btn ${styles.secondaryBtn}`} href="/learned/">
                What NUL has learned
              </Link>
              <Link className={`atl-btn ${styles.secondaryBtn}`} href="/reports/">
                Failed reports
              </Link>
            </div>
          </div>
        </header>

        <section className="rep-shell" aria-label="Registry standard">
          <div className={styles.registryBar}>
            <div className={styles.registryCell}>
              <p className={styles.registryFigure}>{questionCount}</p>
              <p className={styles.registryLabel}>{questionCountLabel}</p>
              <p className={styles.registryMeta}>
                Registry v{OPEN_QUESTIONS_REGISTRY.version} ·{" "}
                <time dateTime={OPEN_QUESTIONS_REGISTRY.updatedOn}>
                  {OPEN_QUESTIONS_REGISTRY.updatedOn}
                </time>
              </p>
            </div>
            {OPEN_QUESTIONS_REGISTRY.antiHubrisRules.map((rule) => (
              <div key={rule.label} className={styles.registryCell}>
                <p className={styles.registryHead}>{rule.label}</p>
                <p className={styles.registryDetail}>{rule.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section
          className={`rep-shell ${styles.questionList}`}
          aria-label="Open frontier questions"
        >
          {OPEN_FRONTIER_QUESTIONS.map((question) => (
            <article
              key={question.id}
              id={question.id}
              className={`rep-card ${styles.questionCard}`}
              aria-labelledby={`${question.id}-title`}
            >
              <header className={styles.questionHead}>
                <p className="rep-tags">
                  <span className={styles.questionBadge}>{question.code}</span>
                  <span className={styles.statusTag}>
                    {QUESTION_STATUS_LABELS[question.status]}
                  </span>
                  <span className="rep-meta">
                    Published <time dateTime={question.date}>{question.date}</time>
                  </span>
                </p>
                <h2 id={`${question.id}-title`} className={styles.questionTitle}>
                  Question {question.number} — {question.title}
                </h2>
                <p className={styles.questionSubtitle}>{question.subtitle}</p>
                <ul className={styles.domainList} aria-label="Relevant areas">
                  {question.domains.map((domain) => (
                    <li key={domain} className={styles.domainTag}>
                      {domain}
                    </li>
                  ))}
                </ul>
              </header>

              <section
                className={styles.sectionBlock}
                aria-labelledby={`${question.id}-context`}
              >
                <h3 id={`${question.id}-context`} className={styles.sectionHeading}>
                  Context and foundations
                </h3>
                <div className={styles.prose}>
                  {question.contextParagraphs.map((paragraph, index) => (
                    <p key={index}>{renderSegments(paragraph, question.id)}</p>
                  ))}
                </div>
              </section>

              <section
                className={styles.sectionBlock}
                aria-labelledby={`${question.id}-naive-fixes`}
              >
                <h3 id={`${question.id}-naive-fixes`} className={styles.sectionHeading}>
                  Why naive fixes fail
                </h3>
                <ol className={styles.tripleGrid}>
                  {question.naiveFixes.map((item, index) => (
                    <li key={item.approach} className={styles.subCard}>
                      <span className={styles.subCardKicker}>
                        Failure {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className={styles.subCardTitle}>{item.approach}</span>
                      <p className={styles.subCardBody}>
                        {renderSegments(item.failureMode, question.id)}
                      </p>
                    </li>
                  ))}
                </ol>
              </section>

              <section
                className={styles.sectionBlock}
                aria-labelledby={`${question.id}-precedents`}
              >
                <h3 id={`${question.id}-precedents`} className={styles.sectionHeading}>
                  Known domain-specific precedents
                </h3>
                <ul className={styles.tripleGrid}>
                  {question.precedents.map((precedent) => (
                    <li key={precedent.label} className={styles.subCard}>
                      <span className={styles.subCardKicker}>{precedent.domain}</span>
                      <span className={styles.subCardTitle}>{precedent.label}</span>
                      <p className={styles.subCardBody}>{precedent.mechanism}</p>
                      {precedent.citation ? (
                        <p className={styles.subCardCite}>
                          Ref:{" "}
                          <a
                            href={`#${questionReferenceAnchor(question.id, precedent.citation.refId)}`}
                          >
                            {precedent.citation.label}
                          </a>
                        </p>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </section>

              <section
                className={styles.sectionBlock}
                aria-labelledby={`${question.id}-prompt`}
              >
                <h3 id={`${question.id}-prompt`} className={styles.sectionHeading}>
                  The open question
                </h3>
                <div className={styles.openCallout}>
                  <blockquote className={styles.openPrompt}>
                    {renderSegments(question.openQuestion, question.id)}
                  </blockquote>
                  <div className={styles.invitationBox}>
                    <p className={styles.invitationText}>{question.antiHubrisInvitation}</p>
                    <div className={styles.invitationActions}>
                      <a
                        className={`atl-btn atl-btn--go ${styles.externalBtn}`}
                        href={priorArtIssueUrl(question)}
                      >
                        Point us to prior art <span aria-hidden="true">↗</span>
                      </a>
                      <a className={styles.smallActionLink} href={NULSPEC_ISSUES_URL}>
                        View existing GitHub issues <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>
                </div>
              </section>

              <section
                className={styles.sectionBlock}
                aria-labelledby={`${question.id}-references`}
              >
                <h3 id={`${question.id}-references`} className={styles.sectionHeading}>
                  Verified references ({question.references.length})
                </h3>
                <ol className={styles.refList}>
                  {question.references.map((ref) => (
                    <li
                      key={ref.id}
                      id={questionReferenceAnchor(question.id, ref.id)}
                      className={styles.refItem}
                    >
                      <div className={styles.refBody}>
                        <p className={styles.refCitation}>
                          <strong>
                            {ref.authors} ({ref.year}).
                          </strong>{" "}
                          {ref.italicTitle ? <em>{ref.title}</em> : ref.title}{" "}
                          {ref.italicTitle ? ref.venue : <em>{ref.venue}</em>}
                          {ref.venueDetail ?? ""}
                        </p>
                        <p className={styles.refLinks}>
                          <a className={styles.doiLink} href={ref.doiUrl}>
                            doi:{ref.doi}&nbsp;<span aria-hidden="true">↗</span>
                          </a>
                          {ref.doiNote ? (
                            <span className={styles.refNote}>{ref.doiNote}</span>
                          ) : null}
                          {ref.archiveUrl && ref.archiveLabel ? (
                            <a className={styles.doiLink} href={ref.archiveUrl}>
                              {ref.archiveLabel}&nbsp;<span aria-hidden="true">↗</span>
                            </a>
                          ) : null}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            </article>
          ))}
        </section>

        <p className="rep-shell rep-note">
          Registry v{OPEN_QUESTIONS_REGISTRY.version}, updated{" "}
          <time dateTime={OPEN_QUESTIONS_REGISTRY.updatedOn}>
            {OPEN_QUESTIONS_REGISTRY.updatedOn}
          </time>
          . Prior art and corrections are tracked publicly via{" "}
          <a className={styles.noteLink} href={NULSPEC_ISSUES_URL}>
            GitHub Issues&nbsp;<span aria-hidden="true">↗</span>
          </a>
          .
        </p>
      </main>
      <SiteFoot />
    </>
  );
}
