# Focus a field after an alert

Display an alert, then return the user to an editable control after dismissal. A missing or unavailable control is skipped.

[JavaScript source](./alert-and-focus.js)

## Usage

Use in an asynchronous handler in a model-driven app with Xrm.Navigation.

```js
await alertAndFocus(form, "your_logic_name_here", "Choose a later end date.")
```

## Configuration

Pass the actual control name to the caller. If handling a save, cancel it synchronously before awaiting the alert.

## Check the behavior

Verify that focus moves only after dismissal. Try a hidden control and a disabled control. Both should return false without trying to change focus.
