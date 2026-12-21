# Read a form value

Read a column on a form where the attribute may be unavailable. The same helper handles dates, lookups, numbers, text and Boolean values.

[JavaScript source](./get-field-value.js)

## Usage

Add this JavaScript web resource to a form. Call it from a form handler and supply a logical name at runtime.

```js
const form = executionContext.getFormContext()
const value = getFieldValue(form, "your_logic_name_here")
```

## Configuration

Replace the example argument with the target column logical name in your own caller. An unconfigured call returns null.

## Check the behavior

Try a column missing from the form and a blank column. Both return null. A zero or false must survive unchanged.
