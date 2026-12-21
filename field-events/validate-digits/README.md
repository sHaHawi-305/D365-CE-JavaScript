# Validate a digit string

Check the length and optional prefix of a numeric string without a form or an API call. The return value is a message suitable for a field notification.

[JavaScript source](./validate-digits.js)

## Usage

Use `validateDigits(value, length, prefix)` in a script. Supply a string to preserve leading zeros. Leave the prefix empty for a length-only rule.

```js
validateDigits("0078", 4, "00") // null
validateDigits("0078", 4, "9")  // prefix error
validateDigits("8!", 2)          // digits-only error
```

## Check the behavior

Outer spaces are trimmed. Empty input passes so the form can enforce requiredness. Test a blank value, an interior space, a wrong length and a wrong prefix. An invalid rule raises a TypeError.
