# arXiv:2607.25091 — Pythia-410M TinyStories Paired Null & Bfloat16 Reward Drift

**Outcome:** Null result on seeded same-prompt evaluation (`p=0.683` exact release; `p=0.956` paper-faithful)\
**Source:** [paper_repro/REPORT.md](https://github.com/Atlas3DSS/nulspec/blob/9cfa4d5cb4a65ce210580e3605bb5ec7bbecb0fa/paper_repro/REPORT.md) (`sha256: 137cbda1b37f3302786b5d88f559e250dc7d64a7a025c038f75013330b517ea8`)

## What was tested

Evaluated Pythia-410M / TinyStories (`SFT PPL = 6.50`, paper `+1.355` reward delta) under both the released marginal stochastic metric and a seeded same-prompt paired evaluator (`200` held-out prompts), across the exact released code (`250 / 250` updates) and paper-faithful controls (`250 / 250` updates).

## What happened

- **Release-style marginal metric vs paired same-prompt metric (exact code):** release-style `Δreward = +1.140`, whereas seeded paired `Δreward = -0.128` (95% bootstrap CI `[-0.759, +0.480]`, paired t-test `p=0.683`, sign-test `p=0.321`, empirical paired win rate `53.8%`).
- **Paper-faithful control:** release-style `Δreward = -0.546`, seeded paired `Δreward = -0.014` (`[-0.503, +0.476]`, `p=0.956`, sign-test `p=0.724`, paired win rate `48.5%`).
- **Implementation-contract bugs found in release code:**
  - `train_reward.py` attached a second `default` LoRA adapter in PEFT `0.18.1`, overwriting the SFT `default` adapter and zeroing SFT LoRA `B` norm from `0.02327` to `0.0`.
  - Release PPO ran reward inference in `bfloat16` despite stating `float32` throughout.
  - On eight 410M examples, changing only `bfloat16` forward batch shape shifted an individual reward by up to `1.1172`, versus `0.000734` in `float32`.
  - Release `verify_results` win rate computed a normal approximation over two marginal distributions rather than same-prompt pairs, and retained only `50 / 200` unseeded generations.

## Takeaway

Unseeded marginal differences and a synthetic normal-approximation win rate can mimic a `+1.14` to `+1.36` RL improvement when same-prompt paired differences sit centered near zero. Separately, `bfloat16` batching sensitivity requires single-example `float32` reward scoring to prevent batch layout from rewriting reward outcomes.
