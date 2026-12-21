# Enable a completion action for a single row

Check whether exactly one selected row has started and remains open. The function accepts Boolean values and numerical flags.

[JavaScript source](./can-complete-selection.js)

## Usage

Call `canCompleteSelection(selectedItems)` from a command enable rule. Supply an array of objects with both flags in `Data`. Grid selection references alone need an adapter that supplies these values.

## Configuration

Set `startedColumn` and `completedColumn` to the two distinct Boolean logical names in the row data. Recheck server state when executing the action.

## Check the behavior

Check zero rows, two rows, missing flag data, and a completed row. They must all return false. One started row with a false, zero or null completion flag should return true.
