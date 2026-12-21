# Field example

## A save button that reports success too early

A project editor closes on click even if the API rejects the update. The acceptance test is that a saved name survives reload, a failed save keeps the draft and a different account cannot edit the project.

1. Reproduce using two synthetic owners. Add server ownership tests and check that a rejected update leaves storage unchanged. Commit the authorization fix with its tests.
2. Keep the form open while pending, block duplicate submits and show the server error inline. Simulate offline mode, reconnect, retry and reload. Commit the UI fix.
3. Verify that an older list response cannot overwrite the saved name. Test narrow and desktop widths. Commit the regression test with the relevant change.

For a local Vite app and a separate API, replace both example addresses with the actual ports and routes.

```sh
python local_probe.py http://127.0.0.1:5173/ http://127.0.0.1:8000/ready
```

The probe checks GET responses, rejects redirects and does not validate page content. A frontend fallback serving HTML at an API path still needs a schema assertion. Check the journey in a browser.
