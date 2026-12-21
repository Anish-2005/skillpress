# Field example

## Two proposed actions

Only action A was approved. B remains pending. A provider times out after storing A. On restart the worker sees an unresolved dispatch and looks up its original operation key. If one matching record exists, store that receipt and mark A reconciled. If results conflict, hold. Do not include B in a retry.

| From | Event | Next | External calls |
|---|---|---|---|
| Proposed | Authorized reviewer accepts A | Approved | None |
| Approved | Atomic claim succeeds | Dispatching | One attempt |
| Dispatching | Timeout after send | Unknown | No new write |
| Unknown | Matching receipt found | Reconciled | Read only |
| Reconciled | Duplicate request | Reconciled | None |
