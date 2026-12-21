# Field example

## Trace comparison app

A user selects run r2 while r1 is loading. Resolve r2 first, then r1. Keep r2 selected and show only its events. On narrow screens show a back button that returns focus to r2.

| Mode | Compute | Persistence | Failure |
|---|---|---|---|
| Demo | Browser with fixture replay | Memory | Reset fixture |
| Owner | Same application server routes | External database | Retry without revealing demo records |

One app deployment plus one optional storage resource. The first release excludes background consumers. A sample acceptance case disconnects the client after a save and reconciles by request ID before retrying.
