# Show a global notification

Display a dismissible banner in a model-driven app. An optional timer clears only the banner created by this call.

## Use

Add [show-global-notification.js](./show-global-notification.js) as a JavaScript web resource. Call the helper from a loaded form or command script. No schema mapping or event registration is required for this helper.

```js
showGlobalNotification("Changes saved.", 1, 5000);
```

Use level `1` for success, `2` for errors, `3` for warnings and `4` for information. Omit the delay or set it to zero for manual dismissal. Delays use whole milliseconds.

The promise returns the banner ID or `null` for invalid input or an unavailable notification API. To remove a banner manually, pass the returned ID to `Xrm.App.clearGlobalNotification`. Keep any confidential details out of the message.

## Verify

1. Check that each level displays the expected severity.
2. Open a timed banner and a persistent banner. Only the timed banner should disappear automatically.
3. Manually dismiss a timed banner. The timer should finish without an unhandled error.
