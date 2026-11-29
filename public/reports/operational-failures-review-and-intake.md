# Operational Failures: Safeguard Refusal (`FR-20260801-001`) and Intake Rejection (`arXiv:2605.06788`)

## 1. Fable safeguard refusal and initial supplemental gate failure (`FR-20260801-001`)

**Source:** [site-data/fable-refusals.json](https://github.com/Atlas3DSS/nulspec/blob/9cfa4d5cb4a65ce210580e3605bb5ec7bbecb0fa/site-data/fable-refusals.json) (`sha256: f82563f6b17c515149192fd509df5ebbc242050c1a885796afa7fcab26b2a2eb`)

- `claude-fable-5` refused a `603,683`-byte review packet under provider category `bio` (`stop_reason: refusal`), returned `0` findings, and charged `$3.224742`. A safeguard non-response has decision weight zero and is never treated as a scientific verdict.
- Initial supplemental fallback attempts also exposed integration defects: GLM-5.2 (`SR-20260801-001`, `$0.047103`) returned a scientific `PASS` whose extra workflow field violated the strict schema, and Kimi-K3 (`SR-20260801-002`, `$1.123173`) burned `13,452` of `16,000` ceiling tokens reasoning and truncated mid-JSON.
- Subsequent calibrated GLM-5.2 (`$0.046745`, high-depth `$0.157606`) and Kimi-K3 (`$0.534315`, high-depth `$0.742362`) passes completed all eight checks (`0` action items). Per-paper Fable was retired on 2026-08-02 (`nulspec-glm-kimi-human-release-gate-v2`).

## 2. Repository intake rejection (`arXiv:2605.06788`)

**Source:** [site-data/public-archive/data/selection-ledger.json](https://github.com/Atlas3DSS/nulspec/blob/9cfa4d5cb4a65ce210580e3605bb5ec7bbecb0fa/site-data/public-archive/data/selection-ledger.json) (`sha256: 40b50d04bf9b51fc7f47b432d61523f310e5cb675e3115b6878c069cf590cacb`)

- *Conformal Agent Error Attribution* was rejected prior to compute (`0.1` human-hours, `$0` GPU burn) because the repository contained zero tracked processed data, scores, results, tags, or releases for exact released-score reproduction.
