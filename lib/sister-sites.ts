// The Atlas sites link to one another from the header and footer of each.
export const ATLAS_URL = "https://atlas3dss.com/";
export const ATLAS_ML_URL = "https://atlas3dss.com/atlas-3d-ml/";
export const MONKEY_ALIGNMENT_URL = "https://monkeyalignment.com/";
export const NULSPEC_GITHUB_URL = "https://github.com/Atlas3DSS/nulspec";
export const NULSPEC_ISSUES_URL = `${NULSPEC_GITHUB_URL}/issues`;
export const NULSPEC_NEW_ISSUE_URL = `${NULSPEC_GITHUB_URL}/issues/new`;

export const SISTER_SITES = [
  {
    href: ATLAS_ML_URL,
    name: "Atlas 3D ML",
    line: "The machine-learning work of Atlas 3D Support Solutions.",
  },
  {
    href: MONKEY_ALIGNMENT_URL,
    name: "Monkey Alignment",
    line: "Interpretability and alignment of AI models you can run yourself.",
  },
  {
    href: ATLAS_URL,
    name: "Atlas 3DSS",
    line: "Atlas 3D Support Solutions.",
  },
] as const;

export const SITE_SECTIONS = [
  { href: "/blog/scheduling-is-all-you-need/", name: "Latest" },
  { href: "/reports/", name: "Failed reports" },
  { href: "/learned/", name: "What we learned" },
  { href: "/questions/", name: "Open questions" },
  { href: "/acts/", name: "Acts of science" },
] as const;
