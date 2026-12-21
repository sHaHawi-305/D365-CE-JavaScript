# Check date order

Compare two JavaScript dates by their timestamps. Equal timestamps fail the strict ordering rule.

[JavaScript source](./validate-date-range.js)

## Usage

Call `validateDateRange(start, end)` from a validator with two Date objects. This helper has no dependency on a model-driven app.

```js
const start = new Date(2025, 0, 1)
validateDateRange(start, new Date(2025, 0, 2)) // null
validateDateRange(start, start) // ordering error
```

## Check the behavior

Test a missing endpoint, an invalid date, equal dates and a later end. Missing values pass so the form can decide whether either column is required.
