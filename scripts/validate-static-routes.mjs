import { createHash } from "node:crypto";
import { readdir, readFile, stat } from "node:fs/promises";
import { join, relative, resolve } from "node:path";

const root = process.cwd();
const outputDirectory = resolve(root, "out");
const postRoute = "blog/scheduling-is-all-you-need";
const postDirectory = resolve(outputDirectory, postRoute);
const sweepDirectory = resolve(postDirectory, "integer-boundary-sweep");
const title =
  "Scheduling is all you need: use sparsity to save time while controlling loss.";
const retiredTopLevelPaths = [
  "data",
  "fable-refusals",
  "methodology",
  "operations",
  "papers",
  "review",
  "selection",
  "sitemap.xml",
  "studies",
];
const prohibitedPostCopy = [
  "human review",
  "private review notes",
  "interpretation boundary",
  "what this page does not claim",
  "quality conclusions",
  "human verdict",
  "publication disabled",
  "unpublished",
];

async function collectFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectFiles(path)));
    } else if (entry.isFile()) {
      files.push(path);
    }
  }
  return files;
}

const files = await collectFiles(outputDirectory);
const relativeFiles = files.map((path) => relative(outputDirectory, path));
const home = await readFile(resolve(outputDirectory, "index.html"), "utf8");
const post = await readFile(resolve(postDirectory, "index.html"), "utf8");

for (const phrase of [
  "AI enthusiasts doing things.",
  "/blog/scheduling-is-all-you-need/",
  "h3-sparsity-timing.svg",
]) {
  if (!home.includes(phrase)) {
    throw new Error(`generated home page omits required copy or link: ${phrase}`);
  }
}

for (const phrase of [
  title,
  "Euler / Simple",
  "Sparse Kitchen at 30% video KV",
  "Exact fixed prompt",
  "What each sparse sequence returned to the clock",
  "What one final dense step changes",
  "pauses the other so their audio never overlaps",
  "Every integer handoff, three at a time",
  "-step Turbo gallery",
  "Generation time at every handoff",
  "Exact wall time for all 55 integer-boundary renders",
  "Time-equivalent depth",
  "One custom sampler. Everything around it stays stock.",
  "https://github.com/Atlas3DSS/H3-Optimizations",
  "Related work",
  "MiniMax H3</a> was trained with native sparse attention",
  "complete output set for direct comparison",
]) {
  if (!post.includes(phrase)) {
    throw new Error(`generated H3 post omits required copy: ${phrase}`);
  }
}
for (const turbo of [4, 8]) {
  if (!post.includes(`id="sweep-turbo-${turbo}"`)) {
    throw new Error(`generated H3 post omits the Turbo ${turbo} gallery`);
  }
}

if ((post.match(/<video/g) ?? []).length !== 14) {
  throw new Error(
    "generated H3 post must contain six headline, two focused-pair, and six sweep videos",
  );
}
if ((post.match(/type="checkbox"/g) ?? []).length !== 12) {
  throw new Error("every generated H3 video card must expose a comparison checkbox");
}
if ((post.match(/<track/g) ?? []).length !== 0) {
  throw new Error("generated H3 post must not contain caption tracks");
}

for (const phrase of prohibitedPostCopy) {
  if (post.toLowerCase().includes(phrase)) {
    throw new Error(`generated H3 post contains removed meta commentary: ${phrase}`);
  }
}

if (post.indexOf("Exact fixed prompt") < post.indexOf("What each sparse sequence returned to the clock")) {
  throw new Error("the exact fixed prompt must remain at the bottom of the post");
}
if (post.indexOf("Every integer handoff, three at a time") < post.indexOf("Exact fixed prompt")) {
  throw new Error("the integer boundary galleries must follow the fixed prompt at the bottom");
}
if (
  post.indexOf("What one final dense step changes") < post.indexOf("Exact fixed prompt") ||
  post.indexOf("What one final dense step changes") >
    post.indexOf("Every integer handoff, three at a time")
) {
  throw new Error("the focused one-dense gallery must sit between the prompt and full sweep");
}
if (
  post.indexOf("Generation time at every handoff") < post.indexOf("Exact fixed prompt") ||
  post.indexOf("Generation time at every handoff") >
    post.indexOf("What one final dense step changes")
) {
  throw new Error("the timing overview must sit between the prompt and focused comparison");
}
if (post.indexOf("Related work") < post.indexOf("Every integer handoff, three at a time")) {
  throw new Error("related work must remain at the bottom after the integer boundary galleries");
}

for (const retiredPath of retiredTopLevelPaths) {
  if (
    relativeFiles.some(
      (path) => path === retiredPath || path.startsWith(`${retiredPath}/`),
    )
  ) {
    throw new Error(`retired public output remains: ${retiredPath}`);
  }
}

const manifest = JSON.parse(
  await readFile(resolve(postDirectory, "manifest.json"), "utf8"),
);
if (manifest.schema !== "nulspec_h3_schedule_note_v1" || manifest.cases?.length !== 6) {
  throw new Error("H3 manifest has an invalid schema or case count");
}

for (const item of manifest.cases) {
  const path = resolve(postDirectory, item.file);
  const metadata = await stat(path);
  if (!metadata.isFile() || metadata.size === 0) {
    throw new Error(`H3 video is absent or empty: ${item.file}`);
  }
  const digest = createHash("sha256").update(await readFile(path)).digest("hex");
  if (digest !== item.sha256) {
    throw new Error(`H3 video digest mismatch: ${item.file}`);
  }
}

const sweepManifest = JSON.parse(
  await readFile(resolve(sweepDirectory, "manifest.json"), "utf8"),
);
const sweepFamilies = sweepManifest.families ?? [];
const sweepCases = sweepFamilies.flatMap((family) => family.cases ?? []);
if (
  sweepManifest.schema !== "nulspec_h3_integer_boundary_gallery_v1" ||
  sweepManifest.case_count !== 55 ||
  sweepCases.length !== 55 ||
  JSON.stringify(sweepFamilies.map((family) => family.case_count)) !==
    JSON.stringify([21, 34])
) {
  throw new Error("generated integer boundary gallery manifest is invalid");
}
for (const item of sweepCases) {
  if (!post.includes(`data-case-id="${item.id}"`)) {
    throw new Error(`integer boundary timing table omits case: ${item.id}`);
  }
  const path = resolve(sweepDirectory, item.file);
  const metadata = await stat(path);
  if (!metadata.isFile() || metadata.size !== item.bytes) {
    throw new Error(`integer boundary video is absent or has the wrong size: ${item.file}`);
  }
  const digest = createHash("sha256").update(await readFile(path)).digest("hex");
  if (digest !== item.sha256) {
    throw new Error(`integer boundary video digest mismatch: ${item.file}`);
  }
}

const graph = await readFile(
  resolve(postDirectory, "h3-sparsity-timing.svg"),
  "utf8",
);
for (const marker of ["−24.5 s", "−57.6 s", "H3 WALL TIME"]) {
  if (!graph.includes(marker)) {
    throw new Error(`H3 timing graph omits marker: ${marker}`);
  }
}

for (const chart of [
  "h3-turbo4-time-equivalence.png",
  "h3-turbo8-time-equivalence.png",
]) {
  const metadata = await stat(resolve(postDirectory, chart));
  if (!metadata.isFile() || metadata.size < 100_000) {
    throw new Error(`time-equivalence chart is absent or truncated: ${chart}`);
  }
}

const failedReports = JSON.parse(
  await readFile(resolve(root, "site-data/failed-reports.json"), "utf8"),
);
const reportsIndex = await readFile(resolve(outputDirectory, "reports/index.html"), "utf8");
const learned = await readFile(resolve(outputDirectory, "learned/index.html"), "utf8");
const questions = await readFile(resolve(outputDirectory, "questions/index.html"), "utf8");
for (const report of failedReports.reports) {
  const page = await readFile(
    resolve(outputDirectory, "reports", report.id, "index.html"),
    "utf8",
  ).catch(() => null);
  if (!page) {
    throw new Error(`generated site omits the failed report page: ${report.id}`);
  }
  if (!reportsIndex.includes(`/reports/${report.id}/`)) {
    throw new Error(`failed reports index does not link to: ${report.id}`);
  }
}
for (const lesson of failedReports.lessons) {
  if (!learned.includes(`id="${lesson.id}"`)) {
    throw new Error(`lessons page omits lesson: ${lesson.id}`);
  }
}
for (const route of ["/reports/", "/learned/", "/questions/"]) {
  if (!home.includes(`href="${route}"`)) {
    throw new Error(`generated home page does not link to ${route}`);
  }
}

for (const marker of [
  'id="q1-silent-errors-cheap-to-detect"',
  "When Can a Workflow Make Silent Errors Cheap to Detect?",
  "Release check scope and disclosed residual limits",
  "18/18 listed DOI records matched Crossref API metadata",
  "certifies_zero_unknowns: false",
  "https://doi.org/10.1145/273865.273901",
  "https://doi.org/10.1145/278298.278306",
  "https://doi.org/10.1145/200836.200880",
  "https://doi.org/10.1145/73007.73015",
  "https://doi.org/10.1109/TAC.1984.1103593",
  "https://doi.org/10.1145/351240.351266",
  "https://doi.org/10.1145/1236457.1236459",
  "https://doi.org/10.1007/3-540-09526-8_5",
  "https://doi.org/10.1145/285055.285060",
  "https://doi.org/10.1002/j.1538-7305.1950.tb00463.x",
  "https://doi.org/10.1126/science.2683079",
  "https://doi.org/10.1109/TC.1984.1676475",
  "https://doi.org/10.1109/TSE.1986.6312924",
  "https://doi.org/10.1145/263699.263712",
  "https://doi.org/10.1080/00411457108231446",
  "https://eudml.org/doc/59024",
  "https://doi.org/10.5479/sil.440357.39088007406663",
  "https://doi.org/10.1109/9.412626",
  "https://doi.org/10.1145/146585.146609",
  "https://doi.org/10.1126/science.1209038",
  "https://github.com/Atlas3DSS/nulspec/issues/new",
]) {
  if (!questions.includes(marker)) {
    throw new Error(`open frontier questions page omits required content: ${marker}`);
  }
}

const sisterLinks = [
  "https://atlas3dss.com/atlas-3d-ml/",
  "https://atlas3dss.com/",
  "https://monkeyalignment.com/",
];
for (const path of relativeFiles.filter((file) => file.endsWith(".html"))) {
  const html = await readFile(resolve(outputDirectory, path), "utf8");
  for (const link of sisterLinks) {
    if (!html.includes(`href="${link}"`)) {
      throw new Error(`${path} does not link to the sister site ${link}`);
    }
  }
}

for (const [label, html] of [
  ["home", home],
  ["post", post],
  ["failed reports", reportsIndex],
  ["lessons", learned],
  ["open questions", questions],
]) {
  if (/noindex|nofollow/i.test(html)) {
    throw new Error(`${label} unexpectedly blocks search indexing`);
  }
}

const robots = await readFile(resolve(outputDirectory, "robots.txt"), "utf8");
if (!/User-agent:\s*\*/i.test(robots) || !/Allow:\s*\//i.test(robots)) {
  throw new Error("robots.txt does not permit crawling");
}
if (/Disallow:\s*\//i.test(robots)) {
  throw new Error("robots.txt still disallows the public site");
}

console.log(
  `validated journal output in ${relativeFiles.length} files with 61 hash-bound H3 videos and ${failedReports.reports.length} failed report pages`,
);
