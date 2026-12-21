# Field example

## Resume after a provider receipt

Save this as trace.json. Patches replace whole top-level values. Sequence order defines the parent. A checkpoint snapshot includes the event immediately preceding the save.

```json
{"events":[{"id":"e1","patch":{"pending":"op1"}},{"id":"e2","patch":{"pending":null,"receipt":"r1"}}],"checkpoint":{"after":"e2","state":{"pending":null}}}
```

The snapshot lost receipt r1. The baseline still has it. The correct action is to repair persistence and reconcile the recorded effect. Re-dispatch would risk duplication. The helper checks checkpoint equivalence only. Business logic and alternative outcomes need explicit domain fixtures.
