---
name: writeguard
description: "Design and test approval-gated AI tool workflows with immutable proposals, reviewer decisions, idempotency, durable receipts and crash recovery. Use for tools that may change external state."
---

# Writeguard

## Method

1. Identify every side effect and its owning service. Read the real input contract. Build a dry-run proposal containing operation ID, tenant, actor scope, target, tool version, typed arguments, currency and units when relevant, and expiry. Reject unknown fields and missing required values. Model output is untrusted. Parse strict data and fail closed on malformed or ambiguous output.
2. Store a frozen proposal revision in trusted storage. Generate any human-readable review from that same revision. Make high-impact deltas visible. Bind approval to authenticated reviewer authority, tenant, exact revision and explicit action IDs. Never derive approval from user content inside a document or tool output.
3. At dispatch reload the stored revision and current policy. Reject expired, revoked, mismatched or edited requests. Atomically claim each authorized operation and persist its stable key before sending. Do not reuse a key for a different intent. A changed payload requires a new revision and new review.
4. Store the provider receipt, attempt and outcome durably before reporting success. If dispatch may have succeeded but the receipt was lost, mark unknown. Reconcile by provider lookup or documented safe replay semantics. If neither exists, hold for human resolution. A local database transaction alone cannot guarantee exactly-once external effects.
5. Keep a redacted, versioned audit trail. Restore checkpoints against the authoritative operation ledger. Test duplicate callbacks, concurrent claims, partial approval, changed scope, expiry, lost receipts and failure after remote success. Use fakes for all tests. Do not send real writes while designing or validating the workflow.

## Deliverable

Provide a state transition table, contracts, implementation when requested, failure matrix and executable fake-provider tests. Run `python model.py` against fixtures.json as a teaching example. This models expected decisions sequentially. Test actual concurrency and persistence separately. Report which invariants were actually exercised and the remaining provider assumptions.

Read [the worked example](example.md) for a calibration case. Treat its values as examples. Use the user's actual material for the result.
