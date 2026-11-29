# arXiv:2607.25091 — Qwen3.6-27B Blinded Judge Position Bias & Outer Audit Failure

**Outcome:** Failed (`reviewer_reliability = 0.32` in outer-teacher audit; excluded as quality oracle)\
**Sources:**
- [extension/artifacts/outer_teacher_audit.json](https://github.com/Atlas3DSS/nulspec/blob/9cfa4d5cb4a65ce210580e3605bb5ec7bbecb0fa/extension/artifacts/outer_teacher_audit.json) (`sha256: 10d2207bfba3770931fa9721adf8e9cacb081606f5203f85ba5040f93163eb5a`)
- [extension/artifacts/external_judge_summary.json](https://github.com/Atlas3DSS/nulspec/blob/9cfa4d5cb4a65ce210580e3605bb5ec7bbecb0fa/extension/artifacts/external_judge_summary.json) (`sha256: 67439771fa484f910903f9a5f5362ef326f3deb1007675294c3a67d69cb13669`)

## What was tested

Used local `Qwen3.6 27B` as an external blinded pairwise quality judge across two reversed orderings (`A/B` and `B/A`) on `50` calibration pairs and `6 x 200` experimental PPO-vs-SFT TinyStories pairs (`exact` and `corrected` runs at 70M, 160M, 410M), followed by an outer-teacher audit of sampled records.

## What happened

- **Calibration passed:** `49 PPO / 1 SFT / 0 ties` (`0.98`, 95% CI `[0.94, 1.0]`, `p=9.06e-14`), `0` position-inconsistent pairs (`raw_a = 0.50`, `raw_b = 0.50`).
- **Experimental arms exposed severe first-position bias:** across the six 200-pair arms, `14` to `53` pairs reversed their mapped verdict under A/B swapping (`19` exact-70M, `19` corrected-70M, `14` exact-160M, `39` corrected-160M, `52` exact-410M, `53` corrected-410M), with `514` raw A selections versus `325` raw B selections overall.
- On consistent `corrected-410m` pairs (`147 / 200`), PPO lost to SFT (`0.4048` win rate: `55 PPO / 83 SFT / 9 ties`, CI `[0.330, 0.483]`, `p=0.0212`).
- **Outer-teacher audit failed:** `overall_assessment = "fail"`, `reviewer_reliability = 0.32`. Sampled rationales contradicted themselves when A and B swapped, alternating between calling candidate A coherent and declaring both incoherent or vice versa.

## Takeaway

Passing an easy calibration slice does not establish order-invariance on real policy outputs. Blinded two-order evaluation plus outer inspection caught positional bias that would otherwise masquerade as automated quality certification.
