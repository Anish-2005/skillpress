---
name: shipbrief
description: "Turn a project idea into a coding-agent handoff ZIP with a runnable interaction prototype, precise UI states, test fixtures and a single-deployment architecture when requested."
---

# Shipbrief

## Method

1. Identify the primary user, one high-value action and a visible success result. Record fixed constraints, chosen defaults and explicitly deferred features. If a repository exists, inspect it first and keep compatible conventions. Decide whether the user wants a build brief or actual implementation.
2. Create the files in blueprint.md. Write a scenario that visits an empty screen, a meaningful result and one recoverable error. Carry the same fixture IDs through prototype, routes, storage, copy and tests. Use the user's domain language.
3. Specify real interaction semantics. Define target, event, selected resource ID, visible result, keyboard path, focus restoration and stale-response behavior. Keep nested actions independently focusable. Define narrow layouts, contrast, sizing, loading, no permission, empty, retry and partial data. Build an executable, locally openable prototype with at least one meaningful state change and a reset.
4. Count independently deployed processes and separately provisioned resources. For a one-deployment web app prefer a single origin, in-process domain logic and server handlers in the same app. Model optional persistence separately. A provider or database still needs setup. Never quietly introduce a second service. Check platform-specific claims against current official documentation when making them.
5. Make the sandbox work without secrets using synthetic fixtures. Owner data must stay separate. A private storage failure must surface as an error. Define server authorization, validation, durable write boundaries, concurrency and failure recovery. Document tasks that cannot finish inside the selected runtime and change the design or surface the conflict.
6. Execute prototype checks, parse fixture JSON, follow local links and compare all commands against actual files. Run `python verify.py PATH_TO_HANDOFF` for the minimum file check. Close contradictions before packaging. Keep credentials, caches, dependencies and hidden machine state out of the archive.

## Deliverable

Deliver the ZIP, repository slug and description, exact starter prompt and deployment summary. Clearly state whether an executable prototype, built app or deployed site exists. Never mark planned checks as passed.

Read [the worked example](example.md) for a calibration case. Treat its values as examples. Use the user's actual material for the result.
