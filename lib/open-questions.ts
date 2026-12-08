import { NULSPEC_NEW_ISSUE_URL } from "@/lib/sister-sites";

// Standalone registry of open cross-domain questions kept separate from active experiments and
// replications. Add future entries to OPEN_FRONTIER_QUESTIONS; each entry must record its prior
// foundations, open gaps in existing approaches, domain precedents, verified citations, and its
// exact release check scope and disclosed residual limits.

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

export type OpenGapApproach = {
  approach: string;
  citation?: { label: string; refId: string };
  gap: readonly TextSegment[];
};

export type DomainPrecedent = {
  domain: string;
  label: string;
  mechanism: readonly TextSegment[];
};

export type SecondaryLink = {
  label: string;
  url: string;
  monospace?: boolean;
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
  secondaryLinks?: readonly SecondaryLink[];
};

export type ReleaseCheckItem = {
  label: string;
  figure: string;
  detail: string;
};

export type ReleaseCheckScope = {
  version: string;
  checks: readonly ReleaseCheckItem[];
  residualLimits: readonly string[];
  nonWarranty: string;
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
  contextParagraphs: readonly (readonly TextSegment[])[];
  existingApproaches: readonly OpenGapApproach[];
  precedents: readonly DomainPrecedent[];
  openQuestionPrompt: readonly TextSegment[];
  openQuestionCriteria: readonly (readonly TextSegment[])[];
  checkScope: ReleaseCheckScope;
  referencesVerifiedOn: string;
  references: readonly VerifiedReference[];
};

export const OPEN_QUESTIONS_REGISTRY = {
  version: "1.2",
  updatedOn: "2026-12-08",
  purpose:
    "Standalone registry of hard cross-domain questions we do not know how to solve, kept separate from active experiments and replications.",
  policyRules: [
    {
      label: "Prior foundations",
      detail: "State the exact theorems, fault models, and adjacent literature each question rests on.",
    },
    {
      label: "Explicit check scope",
      detail:
        "Record the exact checks run and enumerate known residual limits instead of claiming completeness or zero unknowns.",
    },
    {
      label: "Open prior-art call",
      detail:
        "Invite outside readers to spot blind spots hidden from our vantage point and submit prior art or corrections via GitHub Issues.",
    },
  ],
} as const;

export const OPEN_FRONTIER_QUESTIONS: readonly OpenFrontierQuestion[] = [
  {
    id: "q1-silent-errors-cheap-to-detect",
    number: 1,
    code: "Q1",
    title: "When Can a Workflow Make Silent Errors Cheap to Detect?",
    subtitle:
      "Designing representations and independent checks for specified faults in partially modeled systems.",
    date: "2026-12-08",
    status: "open",
    domains: [
      "Verification",
      "Fault diagnosis",
      "Systems engineering",
      "ML pipelines",
      "Physical processes",
    ],
    contextParagraphs: [
      [
        "For some formal problems, a supplied certificate makes a claim easier to check than to establish from scratch. ",
        { code: "NP" },
        " formalizes polynomial-time certificate verification; the size of any practical saving depends on the problem.",
      ],
      [
        { cite: "Shamir (1992)", refId: "shamir-1992" },
        " showed that every ",
        { code: "PSPACE" },
        " language has an interactive proof with a polynomial-time randomized verifier. The ",
        { strong: "PCP theorem" },
        " (",
        { cite: "Arora & Safra, 1998", refId: "arora-safra-1998" },
        "; ",
        { cite: "Arora, Lund, Motwani, Sudan, & Szegedy, 1998", refId: "arora-1998" },
        ") gives a different guarantee: for every ",
        { code: "NP" },
        " language, a polynomial-time verifier can use ",
        { code: "O(log n)" },
        " random bits and query ",
        { code: "O(1)" },
        " bits of a suitably constructed proof; for every yes-instance, some proof is accepted with probability ",
        { code: "1" },
        ", and for every no-instance, every purported proof is rejected with at least a fixed positive probability. ",
        { cite: "Dinur (2007)", refId: "dinur-2007" },
        " gave a combinatorial proof by gap amplification, turning an unsatisfiable constraint instance into one where every assignment violates a constant fraction of checks. ",
        { cite: "Goldreich, Goldwasser, & Ron (1998)", refId: "goldreich-1998" },
        " formalized the distinct problem of property testing — distinguishing objects that satisfy a property from those far from satisfying it via local queries.",
      ],
      [
        "Some workflow errors leave little evidence in the outputs normally inspected, while others already have inexpensive signatures. An engineering analogue of gap amplification would make each specified fault violate checks having at least a fixed positive probability of being sampled. A separate strategy is to maintain one inexpensive invariant that each specified fault necessarily violates. Both strategies face a hard observability boundary: two executions with identical checker-visible evidence have identical alarm probabilities, even if one is physically wrong. The design problem is identifying which faults can be made observable, through which independent measurements or constraints, and at what total cost.",
      ],
    ],
    existingApproaches: [
      {
        approach: "Formal methods (Lean / Coq, Proof-Carrying Code)",
        citation: { label: "Necula, 1997", refId: "necula-1997" },
        gap: [
          "Verify specified properties against a formal model; the link between that formal model and the physical or empirical system requires separate validation.",
        ],
      },
      {
        approach: "Redundancy and multiversion systems",
        citation: { label: "Knight & Leveson, 1986", refId: "knight-leveson-1986" },
        gap: [
          "Can reduce independent failures, but miss common-mode faults when implementations share assumptions or failure signatures; their net value depends on measured joint failure behavior.",
        ],
      },
      {
        approach: "Learned verifiers",
        gap: [
          "May save work or add cost depending on task asymmetry; their accuracy, shared failure modes, and end-to-end cost (including instrumentation, maintenance, and triage) require direct measurement against simpler checks.",
        ],
      },
    ],
    precedents: [
      {
        domain: "Codes & ABFT",
        label: "Error-detecting codes and self-checking computation",
        mechanism: [
          { cite: "Hamming (1950)", refId: "hamming-1950" },
          " formalized error-detecting and error-correcting codes. ",
          { cite: "Huang & Abraham (1984)", refId: "huang-abraham-1984" },
          " introduced Algorithm-Based Fault Tolerance (ABFT), building checksum relations directly into matrix computation so specified faults leave a detectable residual.",
        ],
      },
      {
        domain: "Program checking",
        label: "Cheap randomized and program checking",
        mechanism: [
          { cite: "Freivalds (1979)", refId: "freivalds-1979" },
          " showed randomized projection verifies matrix products in ",
          { code: "O(n²)" },
          " time with constant error probability even if a single entry is wrong. ",
          { cite: "Blum & Kannan (1989 / 1995)", refId: "blum-kannan-1995" },
          " formalized efficient program checking, and ",
          { cite: "Claessen & Hughes (2000)", refId: "claessen-hughes-2000" },
          " (",
          { em: "QuickCheck" },
          ") demonstrated lightweight property-based testing from partial specifications.",
        ],
      },
      {
        domain: "Control & diagnosis",
        label: "Control theory and fault diagnosis",
        mechanism: [
          { cite: "Chow & Willsky (1984)", refId: "chow-willsky-1984" },
          " formalized analytical redundancy and diagnostic residuals for failure detection; ",
          { cite: "Sampath et al. (1995)", refId: "sampath-1995" },
          " formalized diagnosability of discrete-event systems, showing that ordinary state observability alone does not guarantee fault isolation.",
        ],
      },
      {
        domain: "Accounting",
        label: "Double-entry bookkeeping",
        mechanism: [
          "Documented in print by ",
          { cite: "Pacioli (1494)", refId: "pacioli-1494" },
          ", double-entry bookkeeping makes unequal debit and credit totals detectable by a trial balance — illustrating a maintained aggregate invariant while noting that balanced misclassifications, duplications, and omissions can survive that check.",
        ],
      },
      {
        domain: "Physics",
        label: "Conservation laws and symmetries",
        mechanism: [
          { cite: "Noether (1918)", refId: "noether-1918" },
          " connected continuous symmetries of an action with conservation laws under the equations of motion. In an instrumented system, an energy or momentum balance can expose model or measurement inconsistencies once system boundaries, fluxes, and measurement uncertainty are accounted for (though wrong dynamics can conserve the same quantities).",
        ],
      },
      {
        domain: "Biology",
        label: "Cell-cycle checkpoints and ER stress response",
        mechanism: [
          "Cell-cycle checkpoints (",
          { cite: "Hartwell & Weinert, 1989", refId: "hartwell-weinert-1989" },
          ") delay progression in response to specific defects, and the unfolded protein response (",
          { cite: "Walter & Ron, 2011", refId: "walter-ron-2011" },
          ") senses ER stress and promotes adaptation (with persistent unresolved stress contributing to cell death) — selective monitoring and response mechanisms rather than universal error alarms.",
        ],
      },
    ],
    openQuestionPrompt: [
      "Given a class of workflows, a specified fault model, and a stated set of trusted observations, when can we add measurements, redundancy, or maintained invariants that make faults detectable within a useful time and cost budget? Can we predict which faults remain indistinguishable from correct operation?",
    ],
    openQuestionCriteria: [
      [
        "We are interested in methods that bound missed detections and false alarms, state whether faults are accidental or adversarial, and price instrumentation, maintenance, checking, and investigation. A useful result could be a construction that beats direct inspection on a named workflow, or a lower bound showing which additional observation is necessary.",
      ],
      [
        "Fault diagnosis, algorithm-based fault tolerance, program checking, and locally testable codes each address parts of this problem. Which results transfer across workflow classes, and which assumptions prevent that transfer?",
      ],
    ],
    checkScope: {
      version: "1.2",
      checks: [
        {
          label: "Citation check",
          figure: "18 / 18",
          detail:
            "18/18 listed DOI records matched Crossref API metadata (2026-12-08); Noether (1918) original additionally linked via EuDML 59024 and Pacioli (1494) via Smithsonian Libraries DOI.",
        },
        {
          label: "Consistency audit passes",
          figure: "2 passes",
          detail:
            "Automated pre-release consistency audits: Pass 1 (10 blockers fixed) + Pass 2 (3 refinements fixed: PCP completeness, amplification vs. maintained invariant distinction, explicit check-scope phrasing).",
        },
        {
          label: "Hygiene & pattern scan",
          figure: "0 matches",
          detail:
            "Repository hygiene check (check_repository_hygiene.py) + pattern scan for private user paths, RFC1918 IPs, and internal handles in public export; no copyrighted full texts bundled.",
        },
      ],
      residualLimits: [
        "Literature survey is selective rather than exhaustive across all fault-tolerance subfields.",
        "No new formal lower bound or workflow construction is proved here — this entry states an open transfer question.",
        "Empirical detection costs vary by deployment and must be measured per named workflow.",
      ],
      nonWarranty:
        "Even under disciplined self-checks and automated consistency audits, blind spots survive inside any single perspective; outside readers regularly spot omissions hidden from our vantage point. No claim of completeness or zero unknowns (certifies_zero_unknowns: false); submit any counterexample, error report, or missed prior art via GitHub Issues so we can correct the record openly.",
    },
    referencesVerifiedOn: "2026-12-08",
    references: [
      {
        id: "arora-safra-1998",
        authors: "Arora, S., & Safra, S.",
        year: "1998",
        title: "Probabilistic checking of proofs: A new characterization of NP.",
        venue: "Journal of the ACM",
        venueDetail: ", 45(1), 70–122.",
        doi: "10.1145/273865.273901",
        doiUrl: "https://doi.org/10.1145/273865.273901",
      },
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
        id: "blum-kannan-1995",
        authors: "Blum, M., & Kannan, S.",
        year: "1995",
        title: "Designing programs that check their work.",
        venue: "Journal of the ACM",
        venueDetail: ", 42(1), 269–291.",
        doi: "10.1145/200836.200880",
        doiUrl: "https://doi.org/10.1145/200836.200880",
        secondaryLinks: [
          {
            label: "Initial version STOC 1989 · doi:10.1145/73007.73015",
            url: "https://doi.org/10.1145/73007.73015",
            monospace: true,
          },
        ],
      },
      {
        id: "chow-willsky-1984",
        authors: "Chow, E. Y., & Willsky, A. S.",
        year: "1984",
        title: "Analytical redundancy and the design of robust failure detection systems.",
        venue: "IEEE Transactions on Automatic Control",
        venueDetail: ", AC-29(7), 603–614.",
        doi: "10.1109/TAC.1984.1103593",
        doiUrl: "https://doi.org/10.1109/TAC.1984.1103593",
      },
      {
        id: "claessen-hughes-2000",
        authors: "Claessen, K., & Hughes, J.",
        year: "2000",
        title: "QuickCheck: A lightweight tool for random testing of Haskell programs.",
        venue:
          "Proceedings of the Fifth ACM SIGPLAN International Conference on Functional Programming (ICFP)",
        venueDetail: ", pp. 268–279.",
        doi: "10.1145/351240.351266",
        doiUrl: "https://doi.org/10.1145/351240.351266",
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
        id: "freivalds-1979",
        authors: "Freivalds, R.",
        year: "1979",
        title: "Fast probabilistic algorithms.",
        venue: "Mathematical Foundations of Computer Science 1979 (MFCS)",
        venueDetail: ", LNCS 74, pp. 57–69.",
        doi: "10.1007/3-540-09526-8_5",
        doiUrl: "https://doi.org/10.1007/3-540-09526-8_5",
      },
      {
        id: "goldreich-1998",
        authors: "Goldreich, O., Goldwasser, S., & Ron, D.",
        year: "1998",
        title: "Property testing and its connection to learning and approximation.",
        venue: "Journal of the ACM",
        venueDetail: ", 45(4), 653–750.",
        doi: "10.1145/285055.285060",
        doiUrl: "https://doi.org/10.1145/285055.285060",
      },
      {
        id: "hamming-1950",
        authors: "Hamming, R. W.",
        year: "1950",
        title: "Error detecting and error correcting codes.",
        venue: "Bell System Technical Journal",
        venueDetail: ", 29(2), 147–160.",
        doi: "10.1002/j.1538-7305.1950.tb00463.x",
        doiUrl: "https://doi.org/10.1002/j.1538-7305.1950.tb00463.x",
      },
      {
        id: "hartwell-weinert-1989",
        authors: "Hartwell, L. H., & Weinert, T. A.",
        year: "1989",
        title: "Checkpoints: Controls that ensure the order of cell cycle events.",
        venue: "Science",
        venueDetail: ", 246(4930), 629–634.",
        doi: "10.1126/science.2683079",
        doiUrl: "https://doi.org/10.1126/science.2683079",
      },
      {
        id: "huang-abraham-1984",
        authors: "Huang, K.-H., & Abraham, J. A.",
        year: "1984",
        title: "Algorithm-based fault tolerance for matrix operations.",
        venue: "IEEE Transactions on Computers",
        venueDetail: ", C-33(6), 518–528.",
        doi: "10.1109/TC.1984.1676475",
        doiUrl: "https://doi.org/10.1109/TC.1984.1676475",
      },
      {
        id: "knight-leveson-1986",
        authors: "Knight, J. C., & Leveson, N. G.",
        year: "1986",
        title: "An experimental evaluation of the assumption of independence in multiversion programming.",
        venue: "IEEE Transactions on Software Engineering",
        venueDetail: ", SE-12(1), 96–109.",
        doi: "10.1109/TSE.1986.6312924",
        doiUrl: "https://doi.org/10.1109/TSE.1986.6312924",
      },
      {
        id: "necula-1997",
        authors: "Necula, G. C.",
        year: "1997",
        title: "Proof-carrying code.",
        venue:
          "Proceedings of the 24th ACM SIGPLAN-SIGACT Symposium on Principles of Programming Languages (POPL)",
        venueDetail: ", pp. 106–119.",
        doi: "10.1145/263699.263712",
        doiUrl: "https://doi.org/10.1145/263699.263712",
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
        secondaryLinks: [
          {
            label: "Original 1918 text (EuDML 59024)",
            url: "https://eudml.org/doc/59024",
            monospace: true,
          },
        ],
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
        id: "sampath-1995",
        authors: "Sampath, M., Sengupta, R., Lafortune, S., Sinnamohideen, K., & Teneketzis, D.",
        year: "1995",
        title: "Diagnosability of discrete-event systems.",
        venue: "IEEE Transactions on Automatic Control",
        venueDetail: ", 40(9), 1555–1575.",
        doi: "10.1109/9.412626",
        doiUrl: "https://doi.org/10.1109/9.412626",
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
      {
        id: "walter-ron-2011",
        authors: "Walter, P., & Ron, D.",
        year: "2011",
        title: "The unfolded protein response: From stress pathway to homeostatic regulation.",
        venue: "Science",
        venueDetail: ", 334(6059), 1081–1086.",
        doi: "10.1126/science.1209038",
        doiUrl: "https://doi.org/10.1126/science.1209038",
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
        "How this formalism maps to the question (or which assumptions prevent transfer):",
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
