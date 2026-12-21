# Restore status

Resume a paused record using a previously stored choice value. The function keeps the snapshot if the form is missing a column, the record is no longer paused or the destination is invalid.

## Setup

In [restore-status.js](restore-status.js), replace each `your_logic_name_here` separately. Set `statusField` to the choice and `previousField` to a different, nullable whole number column. Set `temporaryValue` to the integer for the paused choice. Include both columns on the form and publish the JavaScript web resource.

## Usage

Call `restoreStatus(formContext)` from a confirmed resume action. It also accepts the execution context. On `true`, the form has the saved choice and an empty snapshot. Save both changes together. A return value of `false` means neither value was changed. The function does not trigger OnChange or save the form.

## Check

Pause a test record and populate the snapshot with a valid prior choice. Verify that only the first call succeeds. Try an empty snapshot, the paused value itself and a choice absent from the available options. All three should leave the record paused.
