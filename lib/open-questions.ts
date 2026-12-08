import { NULSPEC_NEW_ISSUE_URL } from "@/lib/sister-sites";

// Standalone registry of open cross-domain questions kept separate from active experiments and
// replications. Add future entries to OPEN_FRONTIER_QUESTIONS; each entry must record its prior
// foundations, failed naive fixes, domain precedents, verified citations, and a prior-art call.

export type QuestionStatus = "open" | "partially_mapped" | "prior_art_found";

export const QUESTION_STATUS_LABELS: Record<QuestionStatus, string> = {
  open: "Open",
  partially_mapped: "Partially mapped",
  prior_art_found: "Prior art identified",
};

export type TextSegment =
  | string
  | { strong: string }
  | { em: string }
  | { code: string }
  | { cite: string; refId: string };

export type NaiveFixFailure = {
  approach: string;
  failureMode: readonly TextSegment[];
};

export type DomainPrecedent = {
  domain: string;
  label: string;
  mechanism: string;
  citation?: { label: string; refId: string };
};

export type VerifiedReference = {
  id: string;
  authors: string;
  year: string;
  title: string;
  italicTitle?: boolean;
  venue: string;
  venueDetail?: string;
  doi: string;
  doiUrl: string;
  doiNote?: string;
  archiveUrl?: string;
  archiveLabel?: string;
};

export type OpenFrontierQuestion = {
  id: string;
  number: number;
  code: string;
  title: string;
  subtitle: string;
  date: string;
  status: QuestionStatus;
  domains: readonly string[];
  summary: string;
  contextParagraphs: readonly (readonly TextSegment[])[];
  naiveFixes: readonly NaiveFixFailure[];
  precedents: readonly DomainPrecedent[];
  openQuestion: readonly TextSegment[];
  antiHubrisInvitation: string;
  invitedFields: readonly string[];
  references: readonly VerifiedReference[];
};

export const OPEN_QUESTIONS_REGISTRY = {
  version: "1.0",
  updatedOn: "2026-12-08",
  purpose:
    "Standalone registry of hard cross-domain questions we do not know how to solve, kept separate from active experiments and replications.",
  antiHubrisRules: [
    {
      label: "Prior foundations",
      detail: "State the exact theorems and literature each question stands on.",
    },
    {
      label: "Failed naive fixes",
      detail: "Record why standard engineering workarounds break down before asking for new ones.",
    },
    {
      label: "Open prior-art call",
      detail:
        "Invite researchers in other disciplines to name existing formalisms or foundational papers so we can cite and build on them.",
    },
  ],
} as const;

export const OPEN_FRONTIER_QUESTIONS: readonly OpenFrontierQuestion[] = [
  {
    id: "q1-error-smearing-representations",
    number: 1,
    code: "Q1",
    title: 'Error-Smearing Representations ("Real-World PCPs" Outside Pure Algebra)',
    subtitle: "Compiling semi-formal workflows so localized silent errors trip cheap global checks",
    date: "2026-12-08",
    status: "open",
    domains: ["Verification", "Systems", "ML pipelines", "Physical processes"],
    summary:
      "Algebraic proof systems amplify a single localized lie into globally detectable contradictions under constant random spot-checks. Outside pure algebra, subtle errors stay local and evade cheap verification.",
    contextParagraphs: [
      [
        "Almost all verification relies on the ",
        { code: "NP" },
        " asymmetry, where checking an answer is orders of magnitude cheaper than finding it. Beyond ",
        { code: "NP" },
        ", ",
        { cite: "Shamir (1992)", refId: "shamir-1992" },
        " (",
        { code: "IP = PSPACE" },
        "), ",
        { cite: "Arora, Lund, Motwani, Sudan, & Szegedy (1998)", refId: "arora-1998" },
        " (the PCP Theorem), and ",
        { cite: "Dinur (2007)", refId: "dinur-2007" },
        " (PCP by gap amplification) proved that even exponentially hard claims can be checked with a constant number of random spot-checks — ",
        { strong: "if" },
        " the proof is encoded in an algebraic error-correcting representation where a single localized lie smears into globally detectable contradictions.",
      ],
      [
        "Outside pure algebra — in software architectures, empirical ML pipelines, natural-language reasoning, and physical manufacturing — subtle errors stay ",
        { strong: "localized" },
        " rather than smearing globally. Cheap random spot-checks miss them.",
      ],
    ],
    naiveFixes: [
      {
        approach: "Full formalization (Lean / Coq)",
        failureMode: [
          "Applies only where a complete formal specification exists; fails when the specification is physical, empirical, or incomplete.",
        ],
      },
      {
        approach: "N-version redundancy and ensembling",
        failureMode: [
          "Fails when correlated models or implementations share the same representation blind spots.",
        ],
      },
      {
        approach: "Larger neural verifiers",
        failureMode: [
          "Collapse toward ",
          { code: "cost(check) ≈ cost(solve)" },
          " parity while remaining vulnerable to fluent localized shortcuts.",
        ],
      },
    ],
    precedents: [
      {
        domain: "Accounting",
        label: "Double-entry accounting",
        citation: { label: "Pacioli, 1494", refId: "pacioli-1494" },
        mechanism:
          "Forces a single local entry error to break a cheap global trial balance.",
      },
      {
        domain: "Physics",
        label: "Physical conservation laws",
        citation: { label: "Noether, 1918", refId: "noether-1918" },
        mechanism:
          "Symmetries yield global balance sheets (energy, momentum, charge) that surface dynamical violations cheaply.",
      },
      {
        domain: "Biology",
        label: "Biological checkpoints",
        mechanism:
          "Cell-cycle checkpoints and the unfolded protein response force local molecular errors into systemic alarms (apoptosis) before propagation.",
      },
    ],
    openQuestion: [
      "Is there a general engineering calculus for compiling messy, semi-formal workflows (codebases, AI reasoning chains, empirical pipelines, physical manufacturing) into ",
      { em: "error-smearing representations" },
      " — where a localized silent error cannot stay quiet and physically trips a cheap global conservation fuse, without paying full formal-verification cost?",
    ],
    antiHubrisInvitation:
      "If another field (control theory, systems biology, compiler design, fault-tolerant computing, economics) already has an established name or formalism for this exact property, please point us to the foundational papers so we can cite and build on them properly.",
    invitedFields: [
      "Control theory",
      "Systems biology",
      "Compiler design",
      "Fault-tolerant computing",
      "Economics",
    ],
    references: [
      {
        id: "arora-1998",
        authors: "Arora, S., Lund, C., Motwani, R., Sudan, M., & Szegedy, M.",
        year: "1998",
        title: "Proof verification and the hardness of approximation problems.",
        venue: "Journal of the ACM",
        venueDetail: ", 45(3), 501–555.",
        doi: "10.1145/278298.278306",
        doiUrl: "https://doi.org/10.1145/278298.278306",
      },
      {
        id: "dinur-2007",
        authors: "Dinur, I.",
        year: "2007",
        title: "The PCP theorem by gap amplification.",
        venue: "Journal of the ACM",
        venueDetail: ", 54(3), Article 12.",
        doi: "10.1145/1236457.1236459",
        doiUrl: "https://doi.org/10.1145/1236457.1236459",
      },
      {
        id: "noether-1918",
        authors: "Noether, E.",
        year: "1918",
        title: "Invariante Variationsprobleme.",
        venue:
          "Nachrichten von der Gesellschaft der Wissenschaften zu Göttingen, Mathematisch-Physikalische Klasse",
        venueDetail: ", pp. 235–257.",
        doi: "10.1080/00411457108231446",
        doiUrl: "https://doi.org/10.1080/00411457108231446",
        doiNote:
          "English translation (M. A. Tavel, Transport Theory and Statistical Physics, 1(3), 183–207, 1971)",
        archiveUrl: "https://eudml.org/doc/59024",
        archiveLabel: "Original 1918 text (EuDML 59024)",
      },
      {
        id: "pacioli-1494",
        authors: "Pacioli, L.",
        year: "1494",
        title: "Summa de arithmetica, geometria, proportioni et proportionalita.",
        italicTitle: true,
        venue: "Venice.",
        doi: "10.5479/sil.440357.39088007406663",
        doiUrl: "https://doi.org/10.5479/sil.440357.39088007406663",
        doiNote: "Digitized 1494 edition (Smithsonian Libraries)",
      },
      {
        id: "shamir-1992",
        authors: "Shamir, A.",
        year: "1992",
        title: "IP = PSPACE.",
        venue: "Journal of the ACM",
        venueDetail: ", 39(4), 869–877.",
        doi: "10.1145/146585.146609",
        doiUrl: "https://doi.org/10.1145/146585.146609",
      },
    ],
  },
];

export function questionReferenceAnchor(questionId: string, refId: string): string {
  return `${questionId}-ref-${refId}`;
}

export function priorArtIssueUrl(question?: OpenFrontierQuestion): string {
  const params = new URLSearchParams();
  if (question) {
    params.set("title", `Prior art: ${question.code} — ${question.title}`);
    params.set(
      "body",
      [
        `Question: ${question.code} — ${question.title}`,
        `URL: https://nulspec.com/questions/#${question.id}`,
        "",
        "Field / established name:",
        "",
        "Foundational paper(s) or DOI(s):",
        "",
        "How this formalism maps to the question (or where it diverges):",
        "",
      ].join("\n"),
    );
  } else {
    params.set("title", "Prior art: Open Frontier Questions");
    params.set(
      "body",
      [
        "Question number or topic:",
        "",
        "Field / established name:",
        "",
        "Foundational paper(s) or DOI(s):",
        "",
        "Notes:",
        "",
      ].join("\n"),
    );
  }
  return `${NULSPEC_NEW_ISSUE_URL}?${params.toString()}`;
}
