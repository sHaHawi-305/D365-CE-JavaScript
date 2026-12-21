# Require a field based on a choice

Make a column required when a linked choice matches a configured value. An empty selection or a different value restores the specified requirement level.

## Configuration

Set `source`, `target` and the numeric `match` value. Use `fallback` to match the default form requirement. Client-side changes cannot override a server requirement.

## Registration

Register `requireFieldByChoice` from `require-field-by-choice.js` on **OnLoad** and the source **OnChange**, passing execution context. Both attributes must be on the form.

## Verify

Check the matching choice, a different choice and a cleared selection. Verify a missing target produces no change.
