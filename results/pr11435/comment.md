<!-- pairrun -->
## pairrun · ✅ 25 passed

ℹ️ LCP in "home" fell with run order on PR only (τ −0.52), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ FCP in "home" fell with run order on PR only (τ −0.59), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Environment drift: LCP in "hosts" fell with run order on both sides (τ −0.57 base, −0.58 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: FCP in "hosts" fell with run order on both sides (τ −0.62 base, −0.59 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ TTFB in "hosts" fell with run order on PR only (τ −0.55), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Environment drift: LCP in "host" fell with run order on both sides (τ −0.56 base, −0.72 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: FCP in "host" fell with run order on both sides (τ −0.56 base, −0.72 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ The database's log wasn't read: app.database.queries is false in pairrun.yml. Its queries were counted from OpenTelemetry spans.

<details><summary>25 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | +1% (+18 ms) (−1% … +5%) | 5.0% |
| ✅ | home | CLS | −0.001 (−0.035 … ±0.000) | 0.035 |
| ✅ | home | FCP | ±0% (±0 ms) (−1% … +1%) | 10.0% |
| ✅ | home | TTFB | −1% (−1 ms) (−4% … +2%) | 15.7% |
| ✅ | home | Main-thread CPU | +1% (+19 ms) (±0% … +2%) | 5.0% |
| ✅ | home | Server CPU | −1% (−5 ms) (−4% … +2%) | 10.0% |
| ✅ | home | Requests in all | 28, unchanged (every run) | any change in every run |
| ✅ | home | Queries in all | 251–256 → 253–257, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | hosts | LCP | ±0% (−12 ms) (−2% … +1%) | 5.0% |
| ✅ | hosts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | hosts | FCP | −1% (−12 ms) (−2% … +1%) | 10.0% |
| ✅ | hosts | TTFB | ±0% (±0 ms) (−5% … +4%) | 10.4% |
| ✅ | hosts | Main-thread CPU | ±0% (−1 ms) (−2% … +1%) | 5.0% |
| ✅ | hosts | Server CPU | +1% (+13 ms) (−2% … +5%) | 10.0% |
| ✅ | hosts | Requests in all | 60, unchanged (every run) | any change in every run |
| ✅ | hosts | Queries in all | 526–536 → 527–533, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | host | LCP | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | host | CLS | ±0.000 (−0.004 … ±0.000) | 0.020 |
| ✅ | host | FCP | ±0% (−2 ms) (−1% … +1%) | 10.0% |
| ✅ | host | TTFB | −2% (−1 ms) (−10% … +2%) | 14.5% |
| ✅ | host | Main-thread CPU | ±0% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | host | Server CPU | ±0% (±0 ms) (−6% … +5%) | 10.0% |
| ✅ | host | Requests in all | 21, unchanged (every run) | any change in every run |
| ✅ | host | Queries in all | 99–101 → 99–101, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs (checked at 20: every blocking metric decided), alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 161.0.8219.4.
All flows ran: there's no flow coverage for this merge base yet (the warm workflow on the default branch records it).
Base: `00ea313123f9af39015160a9ff903e99d521efe7` at merge base `00ea313`; PR: `a286443c82d9dbf378e43aafda3f0f2a99fc15fa` at `a286443`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 423 ms).
Server spans: Postgres queries from OpenTelemetry (the app's own OpenTelemetry).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
The diagnostic runs also recorded CPU profiles (a sample every 250 µs, browser and Node server). A function counts as slower when both PR runs spent more time in it than both base runs, by at least 5 ms and 20%; it explains a CPU result but never decides one. Those runs record coverage too, which keeps V8 from optimizing, so a function's times there are larger than in the timed runs: compare base's with the PR's.
Database queries are counted per flow step from the server spans above; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
A query is slower when its time per execution is at least 50% longer over the pairs (the interval's lower end) and costs at least 2 ms more per run; that warns, and blocks when Postgres's plan for it has a new full scan.
Took 22 min 27 s · raw samples: `result.json in the pairrun-results artifact`
</details>
