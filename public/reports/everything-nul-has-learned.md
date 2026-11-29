# Everything NULSPEC Has Learned So Far

Updated: 2026-11-28 (publicly cleared evidence only; held and in-flight studies omitted)

This synthesis compiles verified scientific failures, methodological confounds, and review-pipeline lessons from NULSPEC's publicly cleared records. Any unapproved or in-flight work is omitted from public claims.

## Cleared study and intake summary

| Target | Cleared status | Scope verified | Core finding or confound |
|---|---|---|---|
| **arXiv:2607.25091** (*SLM-RL-Agents*) | `PARTIALLY_REPRODUCED` (cleared in `study-260725091.json`) | 30 arms (5 models x 3 corpora x 2 tracks), 200 paired prompts/arm + pilot logs | Released 70M aborted at step 50 on unreset optimizer state; 410M reproduced marginal release delta (`+1.140`) with null paired gain (`-0.128`, `p=0.683`); Track M broke `SFT PPL < 20` rule (`3` high-PPL positive arms); bf16 reward inference shifted individual scores by up to `1.1172`. |
| **arXiv:2605.06788** (*Conformal Agent Error Attribution*) | Rejected at intake (cleared in `selection-ledger.json`) | Pre-compute repository audit | Repository contained zero tracked processed data, scores, results, tags, or releases (`0.1` human-hours, `$0`). |

---

## 1. Scientific and methodological findings (`arXiv:2607.25091`)

1. **Marginal release evaluation hides null same-prompt effects.**
   Reporting two independent unseeded rollout means via a normal-approximation "win rate" reproduced the headline Pythia-410M TinyStories effect (`+1.140` vs `+1.355`), yet seeded same-prompt evaluation showed zero paired advantage in both exact (`-0.128`, 95% CI `[-0.759, +0.480]`, `p=0.683`) and paper-faithful (`-0.014`, CI `[-0.503, +0.476]`, `p=0.956`) runs. Same-prompt paired comparisons with exact seeds and retained continuations are mandatory.

2. **Released code diverges consequentially from manuscript descriptions.**
   In *SLM-RL-Agents*, `train_reward.py` overwrote the SFT LoRA `default` adapter in PEFT `0.18.1` (zeroing the SFT `B` norm from `0.02327`), ran PPO reward inference in bfloat16 rather than float32, rolled back weights without resetting optimizer state, and defined `StableLogitsProcessor` as unused dead code. Released-code (`Track R`) and manuscript-stated (`Track M`) tracks must remain separate rather than silently patched into one run.

3. **Optimizer rollback and precision bugs impersonate RL dynamics.**
   - Five consecutive weight-only rollbacks repeatedly re-corrupted Pythia-70M after step 45 (`45 / 50` finite updates). Resetting optimizer state carried the paper-faithful follow-up to `249 / 250` updates (`16` vs `20` total corruption events across the 30-arm matrix), yet Pythia-160M still exhausted 5 rollbacks on all 3 corpora in both tracks.
   - Changing forward batch shape shifted individual Pythia-410M rewards by up to `1.1172` in `bfloat16` versus `0.000734` in `float32`, forcing single-example `float32` reward scoring in final evaluations.

4. **Track-specific reward models cannot rank cross-track quality.**
   Bundling manuscript-stated operations changed the apparent pattern (`1 / 15` Track R vs `6 / 15` Track M positive at Holm `p < 0.05`) and broke the `SFT PPL < 20` rule on three Track M WikiText arms, but separate Track R and Track M reward models do not share a calibrated score scale.

---

## 2. Automated evaluation, governance, and intake lessons

1. **Calibration accuracy does not predict immunity to position bias (`arXiv:2607.25091` Qwen judge).**
   A blinded 27B Qwen judge scored `49 / 50` (`0.98`, `0` swaps) on clean calibration pairs, then exhibited heavy first-position preference (`514` raw A vs `325` raw B) and `14–53` order-reversed flips per `200`-pair experimental arm. On consistent `corrected-410m` pairs (`147 / 200`), PPO scored below SFT (`0.4048`, `55 PPO / 83 SFT / 9 ties`, `p=0.0212`), and outer-teacher audit failed the judge at `0.32` reliability.

2. **Safety guardrails and reasoning-token budgets can silently break automated release gates (`FR-20260801-001`).**
   Anthropic `claude-fable-5` rejected a `603,683`-byte review packet under provider category `bio` with `0` findings at a `$3.224742` charge; an uncalibrated `16,000`-token Kimi-K3 harness burned `13,452` reasoning tokens before truncating JSON (`$1.123173`), and an extra workflow field invalidated a passing GLM-5.2 check (`$0.047103`). NULSPEC retired per-paper Fable on 2026-08-02 in favor of concurrent blinded GLM-5.2 (`$0.0467`–`$0.1576`) and Kimi-K3 (`$0.5343`–`$0.7424`) audits with explicit output ceilings, fail-closed retry limits, Codex outer trace adjudication, and mandatory human sign-off before publication or author contact.

3. **Pre-compute repository audits prevent wasted GPU runs (`arXiv:2605.06788`).**
   *Conformal Agent Error Attribution* lacked tracked processed data, scores, results, tags, or releases at intake (`0.1` human-hours, `$0` GPU burn) and was rejected before compute allocation.
