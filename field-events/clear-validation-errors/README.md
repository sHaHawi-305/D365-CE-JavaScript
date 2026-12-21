# Clear one validation rule’s errors

Remove stale feedback after a correction. A separate form key supports rules that use different identifiers for the inline error and banner.

[JavaScript source](./clear-validation-errors.js)

## Usage

Call the function after successful validation.

```js
clearValidationErrors(form, ["your_logic_name_here"], "input-check", "save-check")
```

## Configuration

Pass control names in the caller. Supply an empty array to dismiss only the banner. Use the same keys that created the notifications.

## Check the behavior

Create two independent validation messages. Clear the first rule and confirm that the second remains. Repeating cleanup should be harmless.
