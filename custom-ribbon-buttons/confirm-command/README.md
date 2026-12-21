# Confirm a command

Use a native confirmation dialog to guard a synchronous or asynchronous command. Cancel, close and dialog errors leave the callback uncalled.

## Use

Add [confirm-command.js](./confirm-command.js) as a JavaScript web resource. Pass a form context and a callback from your command handler. The helper needs only the model-driven app client API.

```js
function confirmRefresh(primaryControl) {
    return confirmCommand(primaryControl, form => form.ui.refreshRibbon());
}
```

Register the example wrapper on a form command and pass **PrimaryControl**. Keep the helper and wrapper in the same script or ensure the helper loads first. Edit the dialog text to describe the specific action.

The promise resolves to `true` when the callback completes unless it explicitly returns `false`. Cancellation and exceptions resolve to `false`. Handle any operation-specific messages inside the callback.

## Verify

1. Cancel, then close the dialog. Neither should run the action.
2. Confirm once and verify a single call with the current form.
3. Pass a callback that rejects. Verify the result is `false`.
