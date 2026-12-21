# Resolve allowed choices

`getAllowedOptions(value, rules)` returns a new array of permitted dependent Choice values. Supply a JavaScript `Map` with integer keys and arrays of integer values. The function removes duplicates while retaining display order. It returns an empty array for unknown values and malformed rules.

## Use

Copy [get-allowed-options.js](get-allowed-options.js) into a web resource or a JavaScript project. Call it from a handler or a test. It requires no form context or Dataverse connection.

```js
const rules = new Map([[101, [201, 202, 201]], [102, [203]]]);
const allowed = getAllowedOptions(101, rules);
console.assert(allowed.join(",") === "201,202");
console.assert(getAllowedOptions(null, rules).length === 0);
```

## Check

These values are illustrative. Substitute your own numeric choices in a private copy. Mutate the returned array and repeat the call to verify the original mapping remains unchanged. Test an absent key and a string input to confirm both yield an empty list.
