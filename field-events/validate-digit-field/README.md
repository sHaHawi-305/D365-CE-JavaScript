# Validate a numeric text field on change and save

Enforce digit-only input, a fixed length and an optional prefix. The same function handles immediate feedback and blocks invalid saves.

[JavaScript source](./validate-digit-field.js)

## Usage

Upload the script as a JavaScript web resource. Register `validateDigitField` on the target text column's **OnChange** and the form's **OnSave**. Pass execution context to both registrations.

## Configuration

Set `column` to the text column's logical name and `length` to a positive integer. Set `prefix` to a string of initial digits or leave it empty. Keep the placeholder guard intact. An incomplete rule blocks saving with a configuration message.

## Check the behavior

Enter a wrong prefix, an interior space, and too few digits. Verify the inline error and blocked save. Correcting the string must remove the notification. A blank field passes this format check.
