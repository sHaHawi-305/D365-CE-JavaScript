# Show errors on multiple controls

Attach a validation error to one or more form controls. Reusing the same notification key replaces the previous message for that rule.

[JavaScript source](./show-field-errors.js)

## Usage

Use this helper in an event handler. Supply the form context and a list of control names.

```js
showFieldErrors(form, ["your_logic_name_here"], "Check this value.", "input-check")
```

## Configuration

Replace each example control name in the caller. Use visible, editable controls because a field error can block saving.

## Check the behavior

Run twice with the same key and different messages. Confirm that the latest message appears once per control and unrelated messages remain. Clear the notification after correction.
