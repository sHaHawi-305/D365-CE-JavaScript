# Lock controls by status

Make selected form controls read-only when a Boolean switch is on and a choice has a designated value. The two checks allow users to cancel a pending change before the lock takes effect.

## Setup

In [lock-controls-by-status.js](lock-controls-by-status.js), replace each `your_logic_name_here` independently.

- Map `switchField` to the Boolean and `statusField` to the choice.
- Set `lockedValue` to the integer choice value that locks the form.
- List the target control names in `controls`. Exclude the switch and any controls managed by other locking rules. This handler actively enables its targets when the condition becomes false.

Add the JavaScript resource to the form. Register `lockControlsByStatus` on OnLoad and on both columns' OnChange events. Pass execution context.

## Check

Turn the switch on with a different choice. The controls should stay editable. Select the configured choice to disable them and turn the switch off to enable them again. Missing controls are skipped. The return value counts distinct controls updated. This UI rule does not enforce permissions on server writes.
