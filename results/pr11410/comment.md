<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 24 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | home | CLS | 0.791 | 0.791 | +0.001 (±0.000 … +0.066) | Inconclusive |

ℹ️ FCP in "home" rose with run order on PR only (τ +0.49), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ LCP in "hosts" rose with run order on PR only (τ +0.57), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ FCP in "hosts" rose with run order on PR only (τ +0.59), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Environment drift: LCP in "host" rose with run order on both sides (τ +0.56 base, +0.62 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: FCP in "host" rose with run order on both sides (τ +0.56 base, +0.62 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ The database's log wasn't read: app.database.queries is false in pairrun.yml. Its queries were counted from OpenTelemetry spans.

ℹ️ Stopped at 20 pairs: home · CLS was too noisy today to reach a verdict, even with 40 pairs.

<details><summary>24 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | −3% (−61 ms) (−6% … ±0%) | 5.0% |
| ✅ | home | FCP | −1% (−27 ms) (−3% … ±0%) | 10.0% |
| ✅ | home | TTFB | −1% (−1 ms) (−5% … +2%) | 10.0% |
| ✅ | home | Main-thread CPU | −2% (−39 ms) (−4% … −1%) | 5.0% |
| ✅ | home | Server CPU | −1% (−5 ms) (−5% … +2%) | 10.0% |
| ✅ | home | Requests in all | 28, unchanged (every run) | any change in every run |
| ✅ | home | Queries in all | 251–257 → 251–257, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | hosts | LCP | +1% (+20 ms) (−1% … +2%) | 5.0% |
| ✅ | hosts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | hosts | FCP | +1% (+18 ms) (−1% … +2%) | 10.0% |
| ✅ | hosts | TTFB | +1% (+2 ms) (−4% … +4%) | 10.0% |
| ✅ | hosts | Main-thread CPU | +1% (+16 ms) (−1% … +2%) | 5.0% |
| ✅ | hosts | Server CPU | +3% (+29 ms) (−1% … +8%) | 10.0% |
| ✅ | hosts | Requests in all | 60, unchanged (every run) | any change in every run |
| ✅ | hosts | Queries in all | 526–535 → 526–533, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | host | LCP | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | host | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | host | FCP | ±0% (−2 ms) (−1% … +1%) | 10.0% |
| ✅ | host | TTFB | +1% (±0 ms) (−4% … +6%) | 11.7% |
| ✅ | host | Main-thread CPU | −1% (−12 ms) (−2% … +1%) | 5.0% |
| ✅ | host | Server CPU | +1% (+3 ms) (−5% … +6%) | 10.0% |
| ✅ | host | Requests in all | 21, unchanged (every run) | any change in every run |
| ✅ | host | Queries in all | 99–101 → 99–101, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs (checked at 20: too noisy today, more pairs wouldn't decide), alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 161.0.8219.4.
All flows ran: there's no flow coverage for this merge base yet (the warm workflow on the default branch records it).
Base: `1101fba5d23f5c3be79342a693499469eafb680b` at merge base `1101fba`; PR: `a36f764b38c15fe01ca25eb9849a2efe32d08b69` at `a36f764`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 256 ms).
Server spans: Postgres queries from OpenTelemetry (the app's own OpenTelemetry).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
The diagnostic runs also recorded CPU profiles (a sample every 250 µs, browser and Node server). A function counts as slower when both PR runs spent more time in it than both base runs, by at least 5 ms and 20%; it explains a CPU result but never decides one. Those runs record coverage too, which keeps V8 from optimizing, so a function's times there are larger than in the timed runs: compare base's with the PR's.
Database queries are counted per flow step from the server spans above; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
A query is slower when its time per execution is at least 50% longer over the pairs (the interval's lower end) and costs at least 2 ms more per run; that warns, and blocks when Postgres's plan for it has a new full scan.
Took 19 min 3 s · raw samples: `result.json in the pairrun-results artifact`
</details>
