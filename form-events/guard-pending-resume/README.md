# Guard a pending resume

Use form validation to discourage autosave while a paused record awaits a resume decision. An empty, visible and required helper control causes normal validation to fail during that interval. This pattern also affects manual saves and does not protect writes made outside the form.

## Setup

In [guard-pending-resume.js](guard-pending-resume.js), replace the `your_logic_name_here` entries separately. Set `requestField` to a Boolean switch, `statusField` to a choice and `pausedValue` to the paused integer. Map `guardField` to a dedicated, optional text column with an enabled control of the same name. The rule clears that column on every call. Never use it for meaningful data.

Register `guardPendingResume` on form OnLoad and on both source columns' OnChange events. Pass execution context. After a decision, reset the request and run this handler again **before** saving. A programmatic `setValue` does not automatically run OnChange.

## Check

Request a resume on a paused record. The helper should become visible, blank and required, and the function should return `true`. Cancel the request or change the status. Verify that the helper becomes hidden and optional and the function returns `false`. A user can fill the helper, so use an OnSave rule if strict save cancellation is necessary.
