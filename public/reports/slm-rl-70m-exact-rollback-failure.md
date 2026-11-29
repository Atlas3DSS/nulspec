# arXiv:2607.25091 — Pythia-70M TinyStories Exact-Code Rollback Failure

**Outcome:** Failed (`45 / 50` finite PPO updates before rollback stop)\
**Source:** [paper_repro/REPORT.md](https://github.com/Atlas3DSS/nulspec/blob/9cfa4d5cb4a65ce210580e3605bb5ec7bbecb0fa/paper_repro/REPORT.md) (`sha256: 137cbda1b37f3302786b5d88f559e250dc7d64a7a025c038f75013330b517ea8`)

## What was tested

Reran the released SLM-RL-Agents pipeline on Pythia-70M / TinyStories using the stated 5-epoch SFT, 2-epoch reward model, and 250-step PPO budget (`paper_repro/REPORT.md`, `slm-rl-agents-reproduction` full matrix).

## What happened

- After 45 finite PPO updates, an infinite importance ratio corrupted LoRA weights.
- Five consecutive rollbacks restored weights without resetting Adam optimizer moments; each subsequent step re-corrupted immediately and halted the run at step 50 (`45 / 50` finite updates).
- In the paper-faithful follow-up that merged SFT before reward LoRA, ran reward inference in `float32`, and reset optimizer moments on rollback, Pythia-70M hit one corruption at update 192, reset optimizer state, and completed `249 / 250` updates.
- Even after completing `249 / 250` updates, optimization remained unhealthy (`226 / 249` finite updates had negative KL, `146` ratio-threshold warnings) and seeded same-prompt paired evaluation remained null (`-0.084`, 95% CI `[-0.501, +0.334]`, `p=0.691`; empirical paired win rate `46.2%`).
- Across the full 30-arm matrix (`study-260725091.json`), Pythia-70M/TinyStories finished `35` steps before 5 rollbacks in Track R (`completed_with_recovery`), and all three Pythia-160M arms still exhausted the 5-rollback limit in both tracks (`steps 6, 19, 6` Track R; `53, 62, 90` Track M).

## Takeaway

Weight-only rollback leaves corrupted optimizer moments intact and practically guarantees repeat NaN/inf divergence on the next optimizer step. Resetting optimizer state turns an early hard crash into full-budget execution, but cannot rescue unstable KL dynamics when the underlying SFT prior is weak (`SFT PPL = 51.41`).
