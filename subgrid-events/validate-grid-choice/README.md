# Validate a choice on an editable grid

`validateGridChoice(executionContext)` retrieves one saved column from the edited row and checks whether the selected choice is allowed. An invalid selection is cleared locally and the user sees a list of valid options. A valid choice remains in place.

## Configure and register

1. Edit the `config` object in [validate-grid-choice.js](validate-grid-choice.js). Replace each `your_logic_name_here` separately with the logical names of the table, the saved source column and the edited target column.
2. Supply `rules` as a map from integer source values to arrays of allowed target values. For example, use `new Map([[101, [201, 202]]])`. For readable suggestions, set `labels` to a map such as `new Map([[201, "Option A"], [202, "Option B"]])`. Missing labels display the numeric value.
3. Register `validateGridChoice` on the editable grid **OnChange** event. Pass the execution context. The handler ignores edits to other columns and rows with no ID.

The promise resolves to `true` for valid choices, `false` for rejected choices and `null` for skipped checks. A failed read displays a warning and leaves the value unchanged. The handler reads the saved source value and issues no Web API update. Use server-side validation for mandatory rules because grid saves and asynchronous checks can overlap.

## Check in a test grid

On a saved row mapped to two choices, try both valid values and a third value. Only the third should clear. Make a second edit while a read is in flight and verify the older response does not erase the newer choice. Check that a failed read produces a warning.
