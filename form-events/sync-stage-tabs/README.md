# Sync tabs with the active process stage

Update the form on load and after every Business Process Flow stage change. A tab can appear at one or more stages. Unknown stages show every managed tab. The handler leaves other tabs untouched.

## Configuration

Replace each `name` and `stages` entry with the corresponding tab name or exact stage label. Add one rule per tab. Use an empty `stages` array for an always-visible tab. Include every known stage in `knownStages`. Stage labels must match the active user language.

## Registration

Register `syncStageTabs` from `sync-stage-tabs.js` on the form **OnLoad** event with execution context. The function removes its own previous subscription before registering. The same handler applies the visibility rules on stage changes.

## Verify

Move forward and backward through the configured stages. Verify that a shared tab stays visible and an unmatched stage restores all managed tabs. Reload the form and verify a single subscription remains.
