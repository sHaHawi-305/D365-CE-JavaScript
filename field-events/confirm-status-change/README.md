# Confirm a status change

Pause a record with a required explanation, then resume it using the saved status or a fixed destination. [confirm-status-change.html](confirm-status-change.html) contains the form handler and the two-step dialog. It uses the same confirmation flow for both Boolean switches and works without other examples in this collection.

## Deploy

1. Create an HTML web resource from the full file. Copy the **contents** of `<script id="host-script">` into a separate JavaScript form web resource. Keep the tags out of the JavaScript resource.
2. In the form script, replace each configuration value marked `your_logic_name_here` individually and leave the guard comparisons unchanged. Set `dialogResource` to the HTML resource name and map the five columns below.
3. Set `pausedValue` to the integer paused choice. Leave `fixedReturnValue` as `null` to restore the saved choice or supply another valid integer to always return to that choice.
4. Add all five columns to the form. Register `confirmStatusChange` on the **OnChange** events of `pause` and `resume` with execution context. The switches should default to false. Publish both resources and the form.

| Setting | Column | Use |
| --- | --- | --- |
| `pause` | Boolean | Stays on after pausing until resume |
| `resume` | Boolean | Requests a return and then resets |
| `status` | Choice | Must permit the intended transition |
| `previous` | Nullable whole number | Holds a snapshot while paused |
| `reason` | Optional text | Holds the explanation until resume |

## Behavior

The form opens a modal with a mode and random request ID. The dialog records a confirmation in same-origin session storage under that ID. The host consumes and removes the entry after the modal closes. Cancel and Escape return no confirmation. The reason is never included in the URL. Use a secure browser context with `crypto.randomUUID`, session storage and an HTML dialog host that supports closing the resource via `window.close()`. Avoid sensitive text in this browser storage example.

While the dialog is open, the form handler prevents OnSave. It removes that guard before saving. A successful transition saves **all pending form changes**, fires the status column's OnChange event for any UI rules and returns `true`. A missing response, invalid status or failed save returns `false`. Use this on existing records and verify that both status transitions are allowed. Avoid simultaneous scripts that modify these columns while the dialog is open.

## Check in a sandbox

- Open pause, continue, try a blank reason, then use Back and Cancel. No save should occur.
- Pause with a valid reason. Check the saved status snapshot and explanation. Resume and verify both are cleared.
- Try a missing snapshot in restore mode, a rejected save and a dismissed dialog. Verify no unintended status change and that normal saving works again.
- Verify that your host closes the HTML modal and shares session storage with the form.
