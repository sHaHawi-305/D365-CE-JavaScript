# Run an automation for a saved record

Post the current row ID as JSON to an HTTP endpoint that starts a Power Automate flow. An optional confirmation dialog precedes the request. A progress banner is cleared when the request finishes.

## Configure

Edit the settings at the top of [run-record-automation.js](./run-record-automation.js) in a private deployment copy.

| Setting | Value |
| --- | --- |
| `flowApi` | Replace `your_flow_api` with an absolute HTTPS endpoint for an authenticated gateway. |
| `names.input` | Replace `your_logic_name_here` with the request property your API expects for the row ID. |
| `askFirst` | Keep `true` for confirmation. Set to `false` to run immediately. |

Use a gateway that authorizes the caller and checks access to the row. Keep any signed trigger URL, secret or API key on the server. This example rejects URLs containing credentials, query strings or fragments and blocks redirects. The browser uses the default same-origin credential policy. If a separate gateway requires authentication headers, integrate your application's approved sign-in mechanism and configure CORS there.

The request body contains a single property with the row ID as a string without braces. Unconfigured placeholders prevent the POST. No additional JavaScript web resources are required.

## Register

Publish the script as a JavaScript web resource. Configure a form command to call `runRecordAutomation` with **PrimaryControl**. Save new records and pending edits before running the command.

A `true` result means the endpoint returned a successful HTTP status. The flow may finish later. The script refreshes the unchanged form and ribbon after acceptance. It leaves pending edits alone. If a refresh fails, refresh manually and check the result before running again.

## Verify with a mock endpoint

1. Test missing configuration, a new row, unsaved edits and cancellation. Each case should send zero requests.
2. Confirm on a saved row. Verify a single JSON POST with the configured property and a refresh on acceptance.
3. Return an error status. Check that the progress banner clears and an error appears.
4. Edit the row during the request. Verify the pending edit survives and a manual refresh is suggested.
