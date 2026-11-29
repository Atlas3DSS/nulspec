# arXiv:2607.25091 — SLM-RL-Agents 30-Arm Matrix (`PARTIALLY_REPRODUCED`)

**Outcome:** `PARTIALLY_REPRODUCED`\
**Sources:**
- [site-data/publications/study-260725091.json](https://github.com/Atlas3DSS/nulspec/blob/9cfa4d5cb4a65ce210580e3605bb5ec7bbecb0fa/site-data/publications/study-260725091.json) (`sha256: 1692ff4fc0977d255f14b055063e542bb92ce7c6008ffc892ad93a28ae941d31`)
- [site-data/public-archive/studies/260725091/artifacts/result-summary.md](https://github.com/Atlas3DSS/nulspec/blob/9cfa4d5cb4a65ce210580e3605bb5ec7bbecb0fa/site-data/public-archive/studies/260725091/artifacts/result-summary.md) (`sha256: 21fab5e1de4ed698de0d9a80e81371ac17887f8bd00953f12be725a6c10b955b`)

## What was tested

Completed all `30` registered arms (`5` models x `3` corpora x seed `42` x `2` tracks): `15` exact released-code runs (`Track R`) and `15` manuscript-stated bundle runs (`Track M`: merge SFT adapter before reward LoRA, float32 PPO reward scoring, reset optimizer moments after rollback), evaluated over `200` paired prompts per arm (`10,000` bootstrap replicates; `100,000` sign-flip replicates with within-track Holm adjustment).

## What happened

- **Track R (`15` arms):** `12 / 15` published reward deltas fell inside conditional 95% prompt intervals, `11 / 15` reached the full 250-step budget (`Pythia-70M/TinyStories` stopped at step 35 and all three `Pythia-160M` arms stopped at 5 rollbacks at steps 6, 19, and 6), directional verdicts were `4 MATCH / 1 DIVERGES / 10 INCONCLUSIVE`, and `1 / 15` reached deterministic paired Holm `p < 0.05` (`SmolLM2-360M/WikiText`: `+0.6190`, `p=0.00015`).
- **Track M (`15` arms):** `5 / 15` published deltas fell inside conditional prompt intervals, `12 / 15` reached 250 steps (all three `Pythia-160M` arms still exhausted 5 rollbacks at steps 53, 62, and 90; total corruption events dropped from `20` to `16`), directional verdicts were `3 MATCH / 1 DIVERGES / 11 INCONCLUSIVE`, and `6 / 15` reached deterministic paired Holm `p < 0.05`.
- **Consequential code-vs-paper divergence:** `Pythia-410M/WikiText` reversed from `-1.0429` published to `+1.6959` release-style and `+1.7139` paired in Track M.
- **Headroom rule breakdown:** The `SFT PPL < 20` necessary-condition observation held in Track R (`0 / 15` positive high-PPL arms) and failed in Track M (`3` high-PPL WikiText arms exceeded `+0.2` release delta; `2` under paired endpoint).

## Limits

Track R and Track M train separate reward models without a calibrated shared scale, all `30` arms reflect single training seeds (`42`), and the external Qwen quality judge failed outer-teacher audit (`0.32` reviewer reliability), leaving perceived output quality unresolved.
