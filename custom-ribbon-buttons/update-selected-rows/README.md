# Update selected rows and display the results

`updateSelectedRows(selectedItems, control, profileKey)` lets two grid commands share one implementation. Each command supplies a distinct profile key. After confirmation, the function reads each selected row, updates eligible rows and displays counts of updated, skipped, blocked and failed rows.

## Deploy from one source file

[update-selected-rows.html](update-selected-rows.html) keeps the command and its result page together. A model-driven app needs a JavaScript command library and an HTML web resource at runtime.

1. Publish the complete file as an HTML web resource. The page declares the command but never calls it on load.
2. Copy the contents of `<script id="host-script">` into a JavaScript web resource, excluding the script tags. In that private library, edit only the `config` object. Replace each `your_logic_name_here` with the corresponding table logical name, Choice column logical name and HTML resource name.
3. For each profile, set a descriptive confirmation title, an array of allowed starting values, an optional array of values to skip and an integer target. For example, `{ title: "Apply change", allowed: [101, 102], warn: [103], target: 104 }`. Values in `allowed` must be distinct from the target and skip list.
4. Register `updateSelectedRows` for each command. Pass `SelectedControlSelectedItemReferences`, `SelectedControl` and a string literal of `first` or `second`, in that order. Configure only the profiles you intend to use. An incomplete selected profile blocks the operation.

## Data flow

- `processRows()` reads one saved column per distinct row and applies the configured target only when the current value is allowed. The command writes immediately and refreshes a supplied grid after successful updates.
- `openResultDialog(counts)` passes JSON through the navigation `data` parameter. Only integer counts travel in the URL. A native alert provides a fallback if navigation fails.
- `getResultCounts(search)` parses and checks the four counts. `appendResultCard(...)` creates accessible result groups using text nodes. Use the dialog's built-in close control to return to the grid.

The promise resolves to the counts or to `null` if the batch never started. Updates are independent and can partially succeed. The read and update are separate requests. Enforce critical transitions server-side to protect against concurrent changes.

## Check in a sandbox

- First cancel the prompt and verify no rows change. Then test a duplicate selection and verify each row is processed once.
- Mix eligible, skipped, blocked and inaccessible test rows. Confirm only eligible rows change and that the four counts add up to the distinct selection size.
- Open the HTML file without query data to verify its empty state. To preview all four groups locally, append `?data=%7B%22updated%22%3A2%2C%22skipped%22%3A1%2C%22blocked%22%3A1%2C%22failed%22%3A1%7D`.
