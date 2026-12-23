<!-- pairrun -->
## pairrun · ✅ 25 passed

ℹ️ The database's log wasn't read: app.database.queries is false in pairrun.yml. Its queries were counted from OpenTelemetry spans.

<details><summary>25 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | −1% (−19 ms) (−2% … ±0%) | 5.0% |
| ✅ | home | CLS | ±0.000 (−0.065 … +0.065) | 0.067 |
| ✅ | home | FCP | ±0% (−3 ms) (−1% … +1%) | 10.0% |
| ✅ | home | TTFB | −1% (−1 ms) (−5% … +1%) | 10.0% |
| ✅ | home | Main-thread CPU | ±0% (−7 ms) (−1% … +1%) | 5.0% |
| ✅ | home | Server CPU | +1% (+5 ms) (−2% … +3%) | 10.0% |
| ✅ | home | Requests in all | 28, unchanged (every run) | any change in every run |
| ✅ | home | Queries in all | 251–257 → 251–257, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | hosts | LCP | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | hosts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | hosts | FCP | ±0% (+4 ms) (−1% … +1%) | 10.0% |
| ✅ | hosts | TTFB | −1% (−3 ms) (−3% … +1%) | 10.0% |
| ✅ | hosts | Main-thread CPU | ±0% (−7 ms) (−2% … +1%) | 5.0% |
| ✅ | hosts | Server CPU | ±0% (±0 ms) (−3% … +2%) | 10.0% |
| ✅ | hosts | Requests in all | 60, unchanged (every run) | any change in every run |
| ✅ | hosts | Queries in all | 526–533 → 526–533, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | host | LCP | ±0% (−4 ms) (−1% … +1%) | 5.0% |
| ✅ | host | CLS | ±0.000 (−0.002 … +0.003) | 0.020 |
| ✅ | host | FCP | ±0% (−4 ms) (−1% … +1%) | 10.0% |
| ✅ | host | TTFB | −2% (−1 ms) (−4% … ±0%) | 10.0% |
| ✅ | host | Main-thread CPU | ±0% (+3 ms) (−1% … +1%) | 5.0% |
| ✅ | host | Server CPU | +1% (+2 ms) (−6% … +8%) | 10.0% |
| ✅ | host | Requests in all | 21, unchanged (every run) | any change in every run |
| ✅ | host | Queries in all | 99–101 → 99–101, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs (checked at 20: every blocking metric decided), alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 161.0.8219.4.
All flows ran: there's no flow coverage for this merge base yet (the warm workflow on the default branch records it).
Base: `2fdc462d63cb485175e956d1e4b27bd3ce59334f` at merge base `2fdc462`; PR: `beb86c617c025790f6b66006f643e1fd14981bfa` at `beb86c6`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 197 ms).
Server spans: Postgres queries from OpenTelemetry (the app's own OpenTelemetry).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
The diagnostic runs also recorded CPU profiles (a sample every 250 µs, browser and Node server). A function counts as slower when both PR runs spent more time in it than both base runs, by at least 5 ms and 20%; it explains a CPU result but never decides one. Those runs record coverage too, which keeps V8 from optimizing, so a function's times there are larger than in the timed runs: compare base's with the PR's.
Database queries are counted per flow step from the server spans above; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
A query is slower when its time per execution is at least 50% longer over the pairs (the interval's lower end) and costs at least 2 ms more per run; that warns, and blocks when Postgres's plan for it has a new full scan.
Took 24 min 32 s · raw samples: `result.json in the pairrun-results artifact`
</details>
