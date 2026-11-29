import {
  OUTCOME_LABELS,
  RECORD_TYPE_LABELS,
  areaLabel,
  sourceHref,
  sourceName,
  type FailedReport,
} from "@/lib/failed-reports";

export function ReportTags({ report }: { report: FailedReport }) {
  return (
    <p className="rep-tags">
      <span className="rep-outcome" data-outcome={report.outcome}>
        {OUTCOME_LABELS[report.outcome]}
      </span>
      <span className="rep-type">{RECORD_TYPE_LABELS[report.record_type]}</span>
      <span className="rep-meta">
        {areaLabel(report.area)} · <time dateTime={report.date}>{report.date}</time>
      </span>
    </p>
  );
}

export function ReportNumbers({ report }: { report: FailedReport }) {
  return (
    <dl className="rep-numbers">
      {report.numbers.map((entry) => (
        <div key={entry.label}>
          <dt>{entry.label}</dt>
          <dd>{entry.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ReportSourceLine({ report }: { report: FailedReport }) {
  return (
    <p className="rep-source">
      Compiled from{" "}
      <a href={sourceHref(report.source)}>
        {sourceName(report.source)} <span aria-hidden="true">↗</span>
      </a>
      <span className="rep-source__hash" title={report.source.sha256}>
        sha256 {report.source.sha256.slice(0, 12)}
      </span>
    </p>
  );
}
