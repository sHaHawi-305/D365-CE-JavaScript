# Toggle status controls

Display a pause switch until pausing is complete, then replace it with a resume switch. The explanation is visible and required only while the pause switch is on.

## Setup

Replace the four `your_logic_name_here` entries in [toggle-status-controls.js](toggle-status-controls.js). Map `pause` and `resume` to Boolean columns, `reason` to an optional text column and `status` to a choice. Set `pausedValue` to its paused integer value. The three editable controls must use the same names as their respective columns.

Register `toggleStatusControls` on form OnLoad and on the pause and status columns' OnChange events. Pass execution context. If another script changes a value through `setValue`, invoke this rule or fire OnChange explicitly.

## Check

| Pause | Status | Visible controls | Reason |
| --- | --- | --- | --- |
| Off | Any | Pause | Cleared and optional |
| On | Other | Pause and reason | Required |
| On | Paused | Resume and reason | Required |

The function returns `false` without changes if required inputs are missing. Turning pause off clears any explanation, including on load. Use a dedicated column if historical notes must be preserved elsewhere.
