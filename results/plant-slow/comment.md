<!-- pairrun -->
## pairrun · ⛔ 1 regression · ⚠️ 2 warnings · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⛔ | hosts | LCP | 3,100 ms | 4,716 ms | +52% (+1,619 ms) (+50% … +54%) | Regression |
| ⚠️ | hosts | FCP | 2,730 ms | 4,356 ms | +59% (+1,598 ms) (+57% … +60%) | Slower |
| ⚠️ | hosts | TTFB | 304 ms | 1,918 ms | +522% (+1,589 ms) (+505% … +534%) | Slower |

📍 **hosts** · LCP +52% (+1,619 ms) (+50% … +54%), FCP, TTFB → `app/controllers/hosts_controller.rb:44` *(in your diff)*, near line 43

🖼️ **hosts:** LCP element `div#foreman-page > header.pf-v6-c-masthead.pf-m-display-inline` · `/assets/navbar-7d935d17008032e4b9a3ded7e4801209e39f05b6e5074419b4278b7f5c1530dd.png` (base: `div#foreman-page > header.pf-v6-c-masthead.pf-m-display-inline` · `/assets/navbar-7d935d17008032e4b9a3ded7e4801209e39f05b6e5074419b4278b7f5c1530dd.png`)

🐢 **hosts** · slower on the server: `GET /hosts` (`HostsController#index`, `app/controllers/hosts_controller.rb:43`) 306 ms → 1.9 s

🐢 **hosts** · slower on the server: `GET /notification_recipients` (`NotificationRecipientsController#index`, `app/controllers/notification_recipients_controller.rb:6`) 22 ms → 28 ms

ℹ️ FCP in "home" fell with run order on PR only (τ −0.55), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ The database's log wasn't read: app.database.queries is false in pairrun.yml. Its queries were counted from OpenTelemetry spans.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | +2% (+43 ms) (±0% … +3%) | 5.0% |
| ✅ | home | CLS | ±0.000 (−0.065 … +0.001) | 0.048 |
| ✅ | home | FCP | ±0% (+12 ms) (−1% … +2%) | 10.0% |
| ✅ | home | TTFB | ±0% (±0 ms) (−1% … +3%) | 10.0% |
| ✅ | home | Main-thread CPU | +1% (+17 ms) (−1% … +2%) | 5.0% |
| ✅ | home | Server CPU | ±0% (±0 ms) (−3% … +5%) | 10.0% |
| ✅ | home | Requests in all | 28, unchanged (every run) | any change in every run |
| ✅ | home | Queries in all | 251–257 → 251–257, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | hosts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | hosts | Main-thread CPU | −1% (−41 ms) (−2% … ±0%) | 5.0% |
| ✅ | hosts | Server CPU | −1% (−9 ms) (−3% … +1%) | 10.0% |
| ✅ | hosts | Requests in all | 60, unchanged (every run) | any change in every run |
| ✅ | hosts | Queries in all | 526–532 → 526–534, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | host | LCP | −1% (−14 ms) (−1% … +1%) | 5.0% |
| ✅ | host | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | host | FCP | −1% (−14 ms) (−1% … +1%) | 10.0% |
| ✅ | host | TTFB | +2% (+1 ms) (−3% … +4%) | 10.0% |
| ✅ | host | Main-thread CPU | −1% (−27 ms) (−2% … ±0%) | 5.0% |
| ✅ | host | Server CPU | ±0% (±0 ms) (−7% … +5%) | 10.0% |
| ✅ | host | Requests in all | 21, unchanged (every run) | any change in every run |
| ✅ | host | Queries in all | 99–100 → 99–101, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>Screenshots of the slower flows</summary>

In the results folder, next to result.json:

- hosts · open: base `diagnostics/hosts-base-130.step-1.png`, PR `diagnostics/hosts-pr-131.step-1.png`
</details>

<details><summary>How this was measured</summary>

20 pairs (checked at 20: every blocking metric decided), alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 161.0.8219.4.
All flows ran: there's no flow coverage for this merge base yet (the warm workflow on the default branch records it).
Base: `815eb585dc53b98877506f392bb0ca1c48d4b545` at merge base `815eb58`; PR: `f21ce116aa98bcd047a3f3f65e3fc52774069d04` at `f21ce11`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 260 ms).
Server spans: Postgres queries from OpenTelemetry (the app's own OpenTelemetry).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
The diagnostic runs also recorded CPU profiles (a sample every 250 µs, browser and Node server). A function counts as slower when both PR runs spent more time in it than both base runs, by at least 5 ms and 20%; it explains a CPU result but never decides one. Those runs record coverage too, which keeps V8 from optimizing, so a function's times there are larger than in the timed runs: compare base's with the PR's.
Database queries are counted per flow step from the server spans above; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
A query is slower when its time per execution is at least 50% longer over the pairs (the interval's lower end) and costs at least 2 ms more per run; that warns, and blocks when Postgres's plan for it has a new full scan.
Took 26 min 14 s · raw samples: `result.json in the pairrun-results artifact`
</details>
