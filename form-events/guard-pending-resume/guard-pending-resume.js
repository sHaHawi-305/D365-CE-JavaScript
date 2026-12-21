/**
 * Require an empty helper field while a resume request awaits confirmation.
 * @param {object} executionContext Form OnLoad or column OnChange context.
 * @returns {boolean} True when the validation guard is active.
 */
function guardPendingResume(executionContext) {
    const requestField = "your_logic_name_here";
    const statusField = "your_logic_name_here";
    const guardField = "your_logic_name_here";
    const pausedValue = null; // Set the integer choice value.

    const form = executionContext?.getFormContext?.();
    const fields = [requestField, statusField, guardField];
    if (!form || !Number.isInteger(pausedValue) || new Set(fields).size !== fields.length) return false;

    const request = form.getAttribute(requestField);
    const status = form.getAttribute(statusField);
    const guard = form.getAttribute(guardField);
    const control = form.getControl(guardField);
    if (!request || !status || !guard || !control) return false;

    const pending = request.getValue() === true && status.getValue() === pausedValue;
    control.setVisible(pending);
    guard.setRequiredLevel(pending ? "required" : "none");
    if (guard.getValue() != null) guard.setValue(null);
    return pending;
}
