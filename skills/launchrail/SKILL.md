---
name: launchrail
description: "Take an existing app from prototype to a tested release. Use when asked to professionalize frontend and backend, fix functionality, run locally, work in small commits or go live. Implement changes in the repo. Use Shipbrief for planning-only requests."
---

# Launchrail

## Method

### 1. Find the shortest path to a working product

Inspect repository instructions, worktree, branch, remotes, lockfile, runtime versions, example configuration, migrations, tests and deployment files. Preserve unrelated edits. Identify the primary user and the action that makes the product useful. Trace the action from UI through API to stored state and back. Reproduce before changing code. Capture the exact failing step and separate existing failures from regressions.

Make a short working list in priority order. Fix data loss, permission errors and broken critical journeys first. Follow with reliability, usability and measured performance. Use the existing stack unless a demonstrated blocker justifies changing it. Continue into implementation without waiting for a planning checkpoint.

### 2. Give the user a testable local app early

Use the project's package manager and documented setup. Use isolated development data, synthetic accounts and local providers where possible. Keep secrets out of client bundles, logs and commits. Confirm the database target before running migrations. Avoid destructive resets. If a real dependency is unavailable, mark the affected integration as unverified and limit fixtures to explicit development mode.

Start frontend and backend on available loopback ports or use the single app server if integrated. Preserve unrelated running processes. Verify the actual bound URLs with [the local probe](local_probe.py), then use a browser to exercise the primary journey. Verify refresh persistence, network requests and console output. A returned HTML shell alone proves little. Keep services running when the user wants to test and the environment permits. State if the URLs are workspace-only. Provide reproducible commands and a stop procedure.

### 3. Improve one working flow at a time

For each slice write a failing test or a reproducible observation, implement the smallest coherent change, test it and inspect the diff. Prefer complete vertical slices over disconnected rewrites.

- **Data and API.** Enforce permissions server-side per resource. Validate inputs, ownership and response shapes. Distinguish invalid, forbidden, missing, conflict and unavailable states. Use atomic operations for related changes. Prevent duplicate effects on retry. Exercise migration compatibility before touching live data.
- **Frontend.** Bind actual data, remove misleading demo success and fix dead controls. Preserve input on failure, announce outcomes, cancel or ignore stale responses and support keyboard navigation. Use [the flow checklist](flow.md). Apply Stillform if available for deeper visual work.
- **Scale.** Identify a likely bottleneck on the critical path. Measure with representative synthetic data and bounded local load. Consider pagination, query plans, duplicate calls, asset weight and cache invalidation. Compare before and after under matching conditions. Never claim throughput from an unmeasured design.
- **Operations.** Surface actionable errors and redacted diagnostics. Distinguish readiness from process liveness. Document required configuration, recovery and known failure modes.

### 4. Commit, push and release deliberately

When requested, commit each reviewed, independently testable slice. Stage only intended paths or hunks and inspect the staged diff. When frequent pushes are authorized, push each passing slice to the agreed branch and verify the remote revision. Check whether a push triggers production. Keep production-triggering changes within the user's release authorization. Do not force-push, bypass checks or overwrite collaborators. If remote access fails, continue independent local work and report unpushed commits.

Run the project's lint, type, test, build and browser checks as applicable. Inspect the production build with development conveniences disabled. For an authorized deployment verify account, project, environment, migration sequence and rollback target. Deploy using the existing pipeline. Smoke-test the actual deployed URL and a safe journey. If unhealthy, use the agreed recovery path and verify recovery. Never infer deployment from a push.

## Deliverable

Return local URLs and exact startup steps, what the user can try, tested journeys, changes by commit, remote status, deployed URL if verified and concrete remaining blockers. Distinguish running locally, pushed, previewed and live. For a scoped fix keep the report short.

Read [the worked example](example.md) for a calibration case. Treat its values as examples. Use the user's actual material for the result.
