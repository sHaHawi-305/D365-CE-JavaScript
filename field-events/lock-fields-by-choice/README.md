# Lock controls for selected choice values

Apply a one-way lock or a reversible rule to several controls. A single locked value supports a record state check. Multiple values support branches of a process.

## Configuration

Set `source` to the controlling choice column and `targets` to control names. Set `lockedValues` to an array of integers. Keep `unlockOthers` off when another rule can disable a control. Set it to `true` only if this rule owns the disabled state.

## Registration

Register `lockFieldsByChoice` from `lock-fields-by-choice.js` on **OnLoad** and the controlling column’s **OnChange** with execution context.

## Verify

Verify the configured choices lock all listed controls. Change to an unmatched choice and test both settings of `unlockOthers`. Include a missing control in the list.
