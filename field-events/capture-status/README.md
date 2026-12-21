# Capture status

Save the current choice in a whole number column before a temporary transition. A repeated call while the record is paused leaves the original snapshot intact.

## Setup

1. Add a choice and a separate whole number column to the form. The second one can be hidden.
2. In [capture-status.js](capture-status.js), replace each `your_logic_name_here` independently. Set `statusField` to the choice and `previousField` to the snapshot column.
3. Set `temporaryValue` to the integer for the temporary status. Add the script as a JavaScript web resource.

## Usage

Call `captureStatus(formContext)` from the confirmed transition before changing the status. It also accepts the execution context. Only proceed when it returns `true`. Save the status change and snapshot together. The function does not save or trigger other handlers.

## Check

Start with a nonempty choice, capture it and verify that the snapshot matches. Change the choice to the temporary value and call again. Expect `false` and an unchanged snapshot. A blank choice or missing column must also return `false`.
