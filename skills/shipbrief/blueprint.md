# Bundle contract

| File | Required content |
|---|---|
| README.md | Product promise, scope, chosen defaults, run path |
| STARTER-PROMPT.md | Tell the coding agent to inspect, implement, test, then report actual results and unresolved decisions |
| DEPLOY.md | Process count, external resources, secrets by environment, rollback and health check |
| specs/product.md | Persona, primary flow, exclusions, acceptance IDs |
| specs/interface.md | Routes, component states, keyboard and responsive behavior, visual tokens |
| specs/engineering.md | Module boundaries, data model, validation, access rules, API examples |
| specs/qa.md | Fixture-driven Given/When/Then cases linked to acceptance IDs |
| fixtures.json | Array of synthetic records with distinct string IDs |
| prototype.html | Self-contained interaction prototype with local fixtures |

For each acceptance ID record trigger, screen result, persisted change and observable failure. Verify one successful path and one interrupted path manually or in a browser. The checker only validates the minimum file inventory and fixture IDs.
