# Enable a start action for a selection

Enable a command only when every selected row is still eligible to start. Empty selections and unavailable row data disable it.

[JavaScript source](./can-start-selection.js)

## Usage

Call `canStartSelection(selectedItems)` from a command enable rule with an array of objects containing `Data`. Adapt the grid selection if it supplies IDs or row references only. For a single-row action, also enforce an exact selection count of one.

## Configuration

Set `startedColumn` to the Boolean column name in the row data. Keep the placeholder check unchanged. Revalidate against current server data when executing a command.

## Check the behavior

Verify an empty array, missing data, mixed flags and multiple eligible rows. False, zero and explicit null are treated as unstarted. Undefined and unknown values disable the rule.
