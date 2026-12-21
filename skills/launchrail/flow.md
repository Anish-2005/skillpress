# Release rehearsal

Record a single line of evidence per applicable row. Use synthetic data. Omit secrets and identifiable records.

| Exercise | Evidence |
|---|---|
| Fresh install | Runtime, locked install command and config variable names |
| Start | Commands, process ownership, actual URLs, stop and restart steps |
| Submit | UI result, server response and persisted result after reload |
| Invalid request | Clear correction and unchanged storage |
| Different owner | Rejected read and mutation without disclosing private details |
| Double click or reconnect | One intended effect and stable receipt |
| Slow or unavailable dependency | Bounded wait, retained input and useful retry |
| Large list | Comparable query count, latency or rendered item count |
| Production build | Checks run, artifact and release target |
| Recovery | Previous revision, data compatibility and health check |

Use **passed**, **failed**, **blocked** or **not applicable** with a reason. Do not treat skipped checks as passing. Keep the report proportional to the change.
