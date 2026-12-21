# Lock or unlock field controls

Apply a lock or unlock to controls bound to one column. The function updates repeated controls on the same form and returns the number changed.

[JavaScript source](./set-field-lock.js)

## Usage

Call `setFieldLock(formContext, column, locked)` from a form handler. Supply true to lock and false to unlock.

```js
setFieldLock(executionContext.getFormContext(), "your_logic_name_here", true)
```

## Configuration

Supply a real column logical name in the calling script. Use this only for controls your handler owns. A form lock is a user-interface setting and cannot enforce access permissions.

## Check the behavior

Use two controls bound to the same column. Verify that both change state. Missing controls and invalid lock arguments produce zero updates.
