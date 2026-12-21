# Show a form validation banner

Give users a form-level explanation when a save fails validation. The caller decides whether to cancel the save.

[JavaScript source](./show-form-banner.js)

## Usage

Call from a form event handler. The notification key belongs to the rule and can be used to clear it later.

```js
const form = executionContext.getFormContext()
showFormBanner(form, "Review the highlighted fields.", "input-check")
form.ui.clearFormNotification("input-check")
```

## Check the behavior

Show the banner twice with the same key. Confirm that only the newest text remains and another rule's banner stays visible. To block saving, call preventDefault on the save event separately.
