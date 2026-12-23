<!-- pairrun -->
## pairrun · ✅ 25 passed

ℹ️ LCP in "home" fell with run order on PR only (τ −0.52), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Environment drift: FCP in "home" fell with run order on both sides (τ −0.60 base, −0.55 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ FCP in "hosts" fell with run order on PR only (τ −0.58), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ TTFB in "hosts" fell with run order on PR only (τ −0.52), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ The database's log wasn't read: app.database.queries is false in pairrun.yml. Its queries were counted from OpenTelemetry spans.

<details><summary>25 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | −2% (−50 ms) (−5% … ±0%) | 5.0% |
| ✅ | home | CLS | +0.001 (−0.001 … +0.037) | 0.037 |
| ✅ | home | FCP | ±0% (+2 ms) (−1% … +1%) | 10.0% |
| ✅ | home | TTFB | +1% (+1 ms) (−1% … +6%) | 13.4% |
| ✅ | home | Main-thread CPU | ±0% (+4 ms) (−1% … +1%) | 5.0% |
| ✅ | home | Server CPU | −2% (−9 ms) (−5% … +4%) | 12.3% |
| ✅ | home | Requests in all | 28, unchanged (every run) | any change in every run |
| ✅ | home | Queries in all | 254–258 → 251–257, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | hosts | LCP | ±0% (−10 ms) (−1% … ±0%) | 5.0% |
| ✅ | hosts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | hosts | FCP | −1% (−12 ms) (−2% … ±0%) | 10.0% |
| ✅ | hosts | TTFB | −1% (−1 ms) (−3% … +2%) | 10.0% |
| ✅ | hosts | Main-thread CPU | ±0% (−8 ms) (−1% … +1%) | 5.0% |
| ✅ | hosts | Server CPU | −1% (−10 ms) (−3% … +1%) | 10.0% |
| ✅ | hosts | Requests in all | 60, unchanged (every run) | any change in every run |
| ✅ | hosts | Queries in all | 526–533 → 526–534, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | host | LCP | ±0% (+4 ms) (±0% … +1%) | 5.0% |
| ✅ | host | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | host | FCP | ±0% (+4 ms) (±0% … +1%) | 10.0% |
| ✅ | host | TTFB | +2% (+1 ms) (−1% … +7%) | 10.0% |
| ✅ | host | Main-thread CPU | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | host | Server CPU | +2% (+5 ms) (−2% … +7%) | 16.6% |
| ✅ | host | Requests in all | 21, unchanged (every run) | any change in every run |
| ✅ | host | Queries in all | 100–102 → 99–101, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs (checked at 20: every blocking metric decided), alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 161.0.8219.4.
All flows ran: there's no flow coverage for this merge base yet (the warm workflow on the default branch records it).
Base: `894d4f911d88691ffca433609eb08049cb3876a2` at merge base `894d4f9`; PR: `4ccf50ea4aab1ccd8805e04e7c3977db4edfb686` at `4ccf50e`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 262 ms).
Server spans: Postgres queries from OpenTelemetry (the app's own OpenTelemetry).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
The diagnostic runs also recorded CPU profiles (a sample every 250 µs, browser and Node server). A function counts as slower when both PR runs spent more time in it than both base runs, by at least 5 ms and 20%; it explains a CPU result but never decides one. Those runs record coverage too, which keeps V8 from optimizing, so a function's times there are larger than in the timed runs: compare base's with the PR's.
Database queries are counted per flow step from the server spans above; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
A query is slower when its time per execution is at least 50% longer over the pairs (the interval's lower end) and costs at least 2 ms more per run; that warns, and blocks when Postgres's plan for it has a new full scan.
Took 21 min 18 s · raw samples: `result.json in the pairrun-results artifact`
</details>
