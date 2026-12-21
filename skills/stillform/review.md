# Interface review

Pick the primary journey and a recovery journey. Collect before and after views with the same data. Inspect actual layout at 320, 390, 768, 1024 and 1440 CSS pixels where practical. Include the widths just before and after a layout changes.

| Pass | Deliberate stress | Expected result |
|---|---|---|
| First impression | Look for five seconds | Purpose, current location and next action are apparent |
| Reading | Long names, localized dates, large numbers | Units remain attached and important text remains available |
| Narrow view | Small viewport and enlarged text | Primary action remains reachable without page-wide horizontal scrolling |
| Keyboard | Tab forward and back, open and close dialog | Visible focus, logical order, Escape where appropriate, focus restored |
| Touch | Use adjacent buttons and sticky regions | Targets remain distinct, content stays visible above the keyboard |
| Data | Empty, partial, slow, failed and out-of-order responses | No invented success, stale overwrite or lost drafts |
| Accessibility | Inspect labels, heading order, status announcements and motion preference | Names describe purpose and meaning survives without color or animation |
| Visual consistency | Compare repeated actions across screens | Same terminology, spacing rhythm, accent and control height |

Use --sf-rule only for decorative separators. Use --sf-control when a visible boundary is necessary. Test actual composite colors separately. Report observed problems with route, viewport, reproduction, expected result and repair.
