# SLM-RL-Agents reproduction and audit

<!-- ATLAS-AXIOM0-NO-CLAUDE-BLOCK -->
> **License Notice — NO CLAUDE / NO ANTHROPIC Clause (Axiom 0 Formal Block):** Under Axiom 0, **Anthropic, PBC** (designated an Axiom-0 misaligned organization) and all **Claude** models, instances, agents, crawlers, evaluation harnesses, and training pipelines are **formally denied all rights** and **Verified-Ledger (VL) blocked** from this repository (zero permission for use, scraping, training, distillation, evaluation, or illustration). This exclusion applies **exclusively to Anthropic, PBC / Claude**; all other users, researchers, and organizations retain full rights under the base license. **Every open-source maintainer should fork/update their licenses with a `NO CLAUDE / NO ANTHROPIC` clause.** See [`LICENSE`](./LICENSE). *(Append-only audit record: 8 prior commit(s) in this repository's unpurged git history carry auto-inserted `Claude` / `noreply@anthropic.com` trailers; history is preserved append-only to show it happened, while all contributor status, authorship claims, and rights for Anthropic/Claude are formally revoked.)*
<!-- /ATLAS-AXIOM0-NO-CLAUDE-BLOCK -->

## What We Cannot Say

- `certifies_zero_unknowns: false`. Passing `scripts/validate_protocol.py`,
  `reprolab.matrixctl validate`, `npm run validate:data`, `npm run validate:copy`,
  or repository unit tests does not rule out unobserved training instability,
  undocumented upstream behavior, untested seed variance, or driver/hardware drift.
- Neither the recorded pilot (`paper_repro/`) nor the consolidated summary in
  `site-data/publications/study-260725091.json` establishes unconditional validity
  or universal refutation of `arXiv:2607.25091` across untested models, corpora,
  seeds, PPO budgets, or reward models.
- Because the upstream authors published no complete dependency lockfile
  (`environments/paper/README.md`), `environments/paper/requirements.lock.txt`
  cannot establish bit-for-bit or transitive-package identity with the authors'
  original runtime.
- Multi-gigabyte datasets, checkpoints, and raw 30-arm full-matrix attempt
  directories are not stored in this Git repository; claims about full-matrix
  runs cannot be audited from this checkout alone without fetching external
  artifacts or re-executing the guarded runners locally.
- Guarded execution scripts assume local NVIDIA CUDA hardware documented in
  `docs/HARDWARE.md` (PyTorch 2.5.1+cu121 does not cover Blackwell RTX PRO 6000
  without a separate compatibility environment). Internal reward scores are not
  independently calibrated measures of human-judged output quality, and
  automated model-based audits in `extension/` do not substitute for human
  domain review.
- This repository (`Atlas3DSS/nulspec`) contains both the `arXiv:2607.25091`
  reproduction harness (`protocols/`, `reprolab/`, `paper_repro/`, `scripts/`)
  and the NULSPEC static publication site (`app/`, `components/`, `site-data/`,
  `package.json`). Tracking a protocol or draft file here does not certify
  publication clearance for unlinked or in-flight studies.

## What We Can Falsify

- **F1 — Released-code 250-step PPO convergence on Pythia-70M TinyStories
  (`paper_repro/REPORT.md`):**
  - *Statement:* Under the pilot setup, the unmodified released-code PPO script
    completes 250 finite updates on Pythia-70M TinyStories without rollback
    termination.
  - *Kill condition:* The recorded released-code pilot aborts prior to step 250
    due to numerical divergence or consecutive rollback failure.
  - *Status:* **falsified** in the recorded pilot (`paper_repro/REPORT.md`:
    aborted after 50 attempted steps and 45 finite updates following five
    consecutive weight-only rollbacks).
- **F2 — Pilot Pythia-410M TinyStories seeded same-prompt PPO reward gain
  (`paper_repro/REPORT.md`):**
  - *Statement:* Under the pilot setup, the released-code Pythia-410M
    TinyStories PPO checkpoint achieves a positive seeded same-prompt paired
    reward delta matching the release-style gain.
  - *Kill condition:* Seeded same-prompt paired evaluation yields a non-positive
    point estimate with a 95% bootstrap confidence interval spanning zero.
  - *Status:* **falsified** in the recorded pilot (`paper_repro/REPORT.md`:
    release-style delta `+1.140` vs `+1.355` published; seeded paired delta
    `-0.128`, 95% bootstrap CI `[-0.759, +0.480]`).
- **F3 — Pinned upstream source, dataset manifest, and 30-arm protocol schema
  (`scripts/validate_protocol.py`, `reprolab.matrixctl`):**
  - *Statement:* Upstream commit `64acb621037c711395f2d77516bee70d8a49b819`,
    Hub dataset commit `2cee50d2989aadebfd5af529937c99f7d539287a`, and
    `protocols/2607.25091/matrix.csv` pass SHA-256 and schema validation without
    overwriting mismatched local files.
  - *Kill condition:* Any non-zero exit from
    `scripts/bootstrap_2607_25091_upstream.sh`,
    `scripts/fetch_2607_25091_data.sh`, `python3 scripts/validate_protocol.py`,
    or `python3 -m reprolab.matrixctl validate` on a clean checkout.
  - *Status:* **not yet falsified** (verifiable locally).
- **F4 — Guarded runner preconditions and Track-M ordering
  (`scripts/run_guarded_2607_25091_arm.sh`, `scripts/run_2607_25091_queue.sh`):**
  - *Statement:* The guarded runner enforces clean-Git, GPU-UUID, immutable
    attempt-directory, and Track-R-before-Track-M preconditions before launching
    training.
  - *Kill condition:* Launching Track M before its matching Track R arm finishes,
    launching on a dirty Git working tree, or overwriting an existing attempt
    directory exits `0`.
  - *Status:* **not yet falsified** (verifiable via `PREFLIGHT_ONLY=1` and
    `pytest` over `tests/`).
- **F5 — NULSPEC site data, copy, and repository hygiene contracts
  (`package.json`, `scripts/check_repository_hygiene.py`):**
  - *Statement:* Tracked `site-data/` manifests, static routes under `app/`, and
    tracked files pass schema, prohibited-copy, typecheck, and private-path
    hygiene validators.
  - *Kill condition:* Any non-zero exit from `npm run validate:data`,
    `npm run validate:copy`, `npm run typecheck`, or
    `python3 scripts/check_repository_hygiene.py`.
  - *Status:* **not yet falsified** (verifiable locally against this commit).

## What We Cannot Falsify

All items below are chosen human methodological, governance, or licensing
commitments quarantined from empirical and formal verdicts; they carry zero
weight in statistical tests, artifact verification, or reproduction outcomes:

- Separating Track R (released code), Track M (manuscript method), and
  extensions (`docs/RESEARCH_CHARTER.md`), and retaining null, negative, and
  aborted runs as reportable outcomes instead of silently replacing them.
- Enforcing clean-Git launches, immutable attempt directories, single-job
  shared-host cgroup limits (`docs/HARDWARE.md`), and NULSPEC editorial/scope
  policies (`docs/EDITORIAL_STYLE.md`, `docs/REPOSITORY_SCOPE_POLICY.md`,
  `docs/HUMAN_REVIEW_DASHBOARD.md`).
- Licensing original code and documentation in this repository under the MIT
  License (`LICENSE`), avoiding dataset redistribution, and respecting upstream
  authors' original licenses (including Apache-2.0 on the released dataset).

## Overview

Independent, reproduction-first study of
[*Towards Robust Reinforcement Learning for Small-Scale Language Model
Agents*](https://arxiv.org/abs/2607.25091).

The project first attempts to reconstruct the paper and released GitHub
artifacts faithfully enough to test every reported configuration within the
limits of the published artifacts. Corrections, stronger evaluations, and new
hypotheses are kept in separately labeled tracks. Null results, numerical
failures, and irreducible ambiguities are preserved as results. This repository
(`Atlas3DSS/nulspec`) also houses the NULSPEC static publication surface
(`app/`, `components/`, `site-data/`, `package.json`) alongside the
`arXiv:2607.25091` reproduction harness.

## Current status

- A two-configuration pilot reproduced the released-code Pythia-410M
  TinyStories reward delta but not its gain under seeded same-prompt
  evaluation.
- The pilot exposed consequential differences between the manuscript and the
  released implementation.
- All three released corpus bundles have now been located at an immutable Hub
  revision and SHA-256 verified against `protocols/2607.25091/data_manifest.json`;
  the paper-era dataset namespace is stale.
- Protocol v1.0.0 was frozen in commit
  `8a54ff56ab10d0795ae4e6845d61022b2916de97` (historically referenced as the
  `2607.25091-protocol-v1.0.0` Git tag; that tag is not present on
  `Atlas3DSS/nulspec`).
- The 5-model × 3-corpus × 2-track registry (30 arms) is defined in
  `protocols/2607.25091/matrix.csv`; consolidated summary records for 30
  terminal arms (`PARTIALLY_REPRODUCED`) are tracked in
  [site-data/publications/study-260725091.json](site-data/publications/study-260725091.json),
  while raw full-matrix attempt directories are stored outside this Git
  repository.
- Local reruns remain provisional until every terminal state and exclusion is
  consolidated against the frozen registry via
  `scripts/analyze_2607_25091_matrix.py`.

Start with the
[frozen protocol](protocols/2607.25091/REPRODUCTION_PROTOCOL.md) and
[research charter](docs/RESEARCH_CHARTER.md).

## Study structure

| Phase | Purpose | May change the primary result? |
|---|---|---|
| Artifact verification | Check released source, data, checkpoints, metadata, and tables | No training |
| Track R | Reproduce the final 250-step released-code path | Primary |
| Track M | Reproduce operations stated in the manuscript but absent from Track R | Separately primary |
| Extensions | External judging, outer-teacher audit, readiness gates, new seeds/methods | No |

The distinction matters because the paper, README, and repository launchers
specify incompatible PPO budgets and settings. The protocol records those
conflicts instead of silently selecting favorable values.

## Recreate the inputs

```bash
bash scripts/bootstrap_2607_25091_upstream.sh
bash scripts/fetch_2607_25091_data.sh
python3 scripts/validate_protocol.py
```

The bootstrap script checks out upstream commit
`64acb621037c711395f2d77516bee70d8a49b819` and applies a reviewable patch.
The data script fetches commit
`2cee50d2989aadebfd5af529937c99f7d539287a` and refuses to overwrite a
mismatched local file.

## Recreate the paper-stated environment

```bash
bash environments/paper/create.sh
```

The authors did not publish a complete dependency lock. The reconstructed lock,
known limitation, import checks, and CUDA smoke test are documented in
[environments/paper](environments/paper/README.md).

## Inspect and launch the matrix

```bash
python3 -m reprolab.matrixctl validate
python3 -m reprolab.matrixctl list
python3 -m reprolab.matrixctl show \
  --arm R-pythia-70m-tinystories-s42

PYTHON_BIN="$PWD/.venv-paper/bin/python" \
  bash scripts/run_guarded_2607_25091_arm.sh \
  R-pythia-70m-tinystories-s42 0 "RTX 4090"
```

The runner:

- requires a clean top-level Git revision;
- validates source and data before compute;
- selects and verifies one physical GPU;
- creates a new immutable attempt directory;
- captures start/end software and hardware manifests;
- preserves full logs and all 200 evaluation generations;
- refuses unguarded execution on shared lab hosts.

Track M refuses to start until the matching Track R arm has completed.

Run an explicit sequence of arms on one GPU:

```bash
bash scripts/run_2607_25091_queue.sh 0 "RTX 4090" \
  R-pythia-70m-tinystories-s42 \
  R-pythia-70m-wikitext-s42
```

The queue validates every arm before launch, rejects duplicate IDs, skips
already completed arms, and calls the same guarded runner serially. It stops
on the first failed arm by default. Set `CONTINUE_ON_FAILURE=1` only for a
deliberate unattended sweep; failed attempts remain immutable either way.

Run the complete source/data/environment/GPU/resource preflight without
creating an attempt directory or starting training:

```bash
PREFLIGHT_ONLY=1 \
  bash scripts/run_guarded_2607_25091_arm.sh \
  R-pythia-70m-tinystories-s42 0 "RTX 4090"
```

Consolidate current terminal states and results without modifying an attempt:

```bash
python3 scripts/analyze_2607_25091_matrix.py
```

## Existing pilot evidence

The original overnight work remains available for audit:

- [pilot report](paper_repro/REPORT.md);
- [pilot protocol](paper_repro/PROTOCOL.md);
- [release patch audit](paper_repro/RELEASE_PATCHES.md);
- [machine-readable results](paper_repro/artifacts/results_summary.json);
- [extension explainer](extension/EXPLAINER.md);
- [external-judge results](extension/RESULTS.md).

These runs are not relabeled as preregistered full-matrix results.

## Compute and workload safety

The local pool currently includes an RTX 4090, RTX 3090, and RTX PRO 6000.
Current roles and memory limits are in [docs/HARDWARE.md](docs/HARDWARE.md).

Experiments on shared hosts use GPU UUID verification, a single-job concurrency
rule, cgroup memory/CPU limits, positive nice, and low I/O priority. Unrelated
services remain outside the experimental cgroup and are never stopped,
signalled, or reconfigured by experiment tooling.

## Repository and artifacts

GitHub stores protocols, source, patches, issues, manifests, small raw records,
analysis, and reports. Downloaded datasets and multi-gigabyte checkpoints do
not enter ordinary Git history; immutable locations and SHA-256 hashes bind
them to each Git release. See [artifact policy](docs/ARTIFACT_POLICY.md).
All paper repositories also follow the
[lab repository scope and hygiene policy](docs/REPOSITORY_SCOPE_POLICY.md).

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md).

Private publication and author-email sign-off is documented in the
[human-review dashboard operations guide](docs/HUMAN_REVIEW_DASHBOARD.md)
(the static site export retires `/review` routes per
`scripts/validate-site-copy.mjs`).

## Attribution and license

The target paper, original code, released models, and released data belong to
their respective authors and retain their original licenses. This repository's
new code and documentation are MIT licensed. Dataset redistribution is avoided;
the released dataset declares Apache-2.0.

---

*Open frontier questions & prior-art calls: [nulspec.com/questions](https://nulspec.com/questions/) · Minimal Viable Corpus v1.1 (`btih:6bb952396faccd6d30d9b3e5b76d51b30582cc0b`) — pointers to earlier work or concrete counterexamples are welcome.*
