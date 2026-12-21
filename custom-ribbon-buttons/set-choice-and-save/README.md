# Set a choice and save the form

Use one command handler for multiple outcomes by passing a different integer to each button. A successful save persists every pending form edit.

## Configuration

Replace `column` with the attribute logical name. Use a column bound to the form, including when its control is in the header. Set `targetValue` through an integer command parameter.

## Registration

Add `set-choice-and-save.js` to a form command and register `setChoiceAndSave`. Pass `PrimaryControl` followed by the integer choice value. Do not pass an execution context. The promise resolves to a Boolean indicating save success.

## Verify

Try two different target choices. Confirm missing configuration and unknown options leave the record untouched. Test a failed save and verify the previous value is restored unless the user changed it meanwhile.
