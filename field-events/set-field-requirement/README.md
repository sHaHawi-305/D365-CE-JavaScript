# Set the requirement level of one field

Set an individual form field to required, recommended or optional. The method reports whether the field was found and updated.

[JavaScript source](./set-field-requirement.js)

## Usage

Call the helper from an event handler after adding the script as a form library.

```js
setFieldRequirement(executionContext.getFormContext(), "your_logic_name_here", "recommended")
```

## Configuration

Pass the real column name in your own script. Server-side requirements can still prevent a save when a form requirement is relaxed.

## Check the behavior

Try each level, an invalid string and a field missing from the form. The last two calls should return false without making a change.
