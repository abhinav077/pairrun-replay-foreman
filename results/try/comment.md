<!-- pairrun -->
## pairrun (quick) · ✅ 6 passed

**Quick mode: counts only, timing not measured.** Requests, errors and database queries were counted; page speed needs a full run.

ℹ️ The database's log wasn't read: app.database.queries is false in pairrun.yml. Its queries were counted from OpenTelemetry spans.

<details><summary>6 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | Requests in all | 28, unchanged (every run) | any change in every run |
| ✅ | home | Queries in all | 254–255 → 255–257, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | hosts | Requests in all | 60, unchanged (every run) | any change in every run |
| ✅ | hosts | Queries in all | 528–531 → 527, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | host | Requests in all | 21, unchanged (every run) | any change in every run |
| ✅ | host | Queries in all | 99–101 → 99, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

3 runs per side, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 161.0.8219.4.
Base: `815eb585dc53b98877506f392bb0ca1c48d4b545` at merge base `815eb58`; PR: `815eb585dc53b98877506f392bb0ca1c48d4b545` at `815eb58`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 266 ms).
Server spans: Postgres queries from OpenTelemetry (the app's own OpenTelemetry).
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from the server spans above; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 11 min 19 s · raw samples: `result.json in the pairrun-results artifact`
</details>
