# Look up a choice label

`getOptionLabel(value, options, fallback)` returns the first matching display label. Use it to turn numeric Choice values into readable messages. Missing, blank and invalid labels use the fallback, which defaults to `"Unknown"`.

## Use

Copy [get-option-label.js](get-option-label.js) into a JavaScript library. Pass an array of objects with numeric `value` and string `text` properties, such as the result of a Choice column's `getOptions()` method. The helper has no external dependencies.

```js
const choices = [{ value: 101, text: "Option A" }];
console.assert(getOptionLabel(101, choices) === "Option A");
console.assert(getOptionLabel(102, choices, "Unavailable") === "Unavailable");
```

## Check

Try an empty options array, a null value and a blank label. Each should return the fallback. To verify localization, pass the options supplied by the user's form and compare the result with the corresponding dropdown label.
