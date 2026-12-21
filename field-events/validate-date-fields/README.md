# Validate a date range on change and save

Require the end timestamp to be strictly later than the start. Show errors on both fields, stop an invalid save and optionally direct focus to the end field.

[JavaScript source](./validate-date-fields.js)

## Usage

Add `validateDateFields` as a JavaScript handler on both date columns' **OnChange** and the form's **OnSave**. Pass execution context as the first parameter each time.

## Configuration

Set `startColumn` and `endColumn` to distinct date column logical names. The form must contain both attributes. `alertOnSave` enables a dialog in addition to the banner. Missing configuration blocks a save.

## Check the behavior

Try equal timestamps and a reversed interval. Both controls should show errors and saving should be blocked. Clear either value or choose a later end to remove feedback. Test the optional alert on a manual save.
