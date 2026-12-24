<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 24 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | host | TTFB | 57 ms | 59 ms | +4% (+2 ms) (−1% … +23%) | Inconclusive |

🐢 **host** · slower on the server: `GET /api/audits` (`Api::V2::AuditsController#index`, `app/controllers/api/v2/audits_controller.rb:11`) 74 ms → 93 ms

ℹ️ FCP in "hosts" fell with run order on base only (τ −0.51), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ TTFB in "hosts" fell with run order on PR only (τ −0.57), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ The database's log wasn't read: app.database.queries is false in pairrun.yml. Its queries were counted from OpenTelemetry spans.

<details><summary>24 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | +1% (+21 ms) (−1% … +3%) | 5.0% |
| ✅ | home | CLS | ±0.000 (−0.001 … +0.001) | 0.026 |
| ✅ | home | FCP | ±0% (+4 ms) (−1% … +2%) | 10.0% |
| ✅ | home | TTFB | −1% (−1 ms) (−4% … +2%) | 10.6% |
| ✅ | home | Main-thread CPU | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | home | Server CPU | ±0% (−1 ms) (−9% … +5%) | 10.9% |
| ✅ | home | Requests in all | 28, unchanged (every run) | any change in every run |
| ✅ | home | Queries in all | 250–257 → 251–257, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | hosts | LCP | ±0% (−4 ms) (−1% … +1%) | 5.0% |
| ✅ | hosts | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | hosts | FCP | −1% (−16 ms) (−2% … ±0%) | 10.0% |
| ✅ | hosts | TTFB | ±0% (±0 ms) (−3% … +2%) | 10.0% |
| ✅ | hosts | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | hosts | Server CPU | +4% (+40 ms) (+2% … +7%) | 10.0% |
| ✅ | hosts | Requests in all | 60, unchanged (every run) | any change in every run |
| ✅ | hosts | Queries in all | 526–533 → 526–533, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | host | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | host | CLS | ±0.000 (−0.002 … ±0.000) | 0.020 |
| ✅ | host | FCP | ±0% (±0 ms) (−1% … +1%) | 10.0% |
| ✅ | host | Main-thread CPU | ±0% (−5 ms) (−1% … +1%) | 5.0% |
| ✅ | host | Server CPU | +4% (+10 ms) (±0% … +14%) | 15.3% |
| ✅ | host | Requests in all | 21, unchanged (every run) | any change in every run |
| ✅ | host | Queries in all | 99–101 → 99–101, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs (checked at 20: every blocking metric decided), alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 161.0.8219.4.
Base: `815eb585dc53b98877506f392bb0ca1c48d4b545` at merge base `815eb58`; PR: `815eb585dc53b98877506f392bb0ca1c48d4b545` at `815eb58`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 268 ms).
Server spans: Postgres queries from OpenTelemetry (the app's own OpenTelemetry).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
The diagnostic runs also recorded CPU profiles (a sample every 250 µs, browser and Node server). A function counts as slower when both PR runs spent more time in it than both base runs, by at least 5 ms and 20%; it explains a CPU result but never decides one. Those runs record coverage too, which keeps V8 from optimizing, so a function's times there are larger than in the timed runs: compare base's with the PR's.
Database queries are counted per flow step from the server spans above; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
A query is slower when its time per execution is at least 50% longer over the pairs (the interval's lower end) and costs at least 2 ms more per run; that warns, and blocks when Postgres's plan for it has a new full scan.
Took 21 min 30 s · raw samples: `result.json in the pairrun-results artifact`
</details>
