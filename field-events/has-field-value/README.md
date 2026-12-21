# Detect a populated field

Check whether a raw form value contains data. Use this predicate before applying a field lock or other conditional form behavior.

[JavaScript source](./has-field-value.js)

## Usage

Call `hasFieldValue(value)` with the raw attribute value. No setup or form context is required.

```js
hasFieldValue(false) // true
hasFieldValue([])    // false
hasFieldValue(0)     // true
```

## Check the behavior

A blank string, null or empty lookup array should return false. Test a nonempty lookup array and a Date object as well. This checks presence only.
