# Start or complete a row with a confirmation

Start or finish a two-step process on a selected row. The command reads current flags before asking for confirmation and can warn about a linked row.

[JavaScript source](./update-stage-flags.js)

## Usage

Register `updateStageFlags` as a JavaScript command in a model-driven app with Xrm available. Pass the form or grid control, the selected IDs array and a Boolean action. Use true for start and false for completion. Require exactly one selected row.

## Configuration

Replace the five `fields` values with a table, two Boolean columns and two date/time columns. Enable `related` only to add a warning. Set its lookup logical name, target table, two choice columns, evidence column and integer comparison values. A missing linked row skips that warning. Leave placeholder guards intact.

## Check the behavior

Try cancelling, attempting completion before start and repeating a completed action. Only confirmed valid transitions should write. Starting resets the completion flag and timestamp. Completion updates only its own pair. A dirty form remains untouched. Use server-side checks for concurrency or authorization.
