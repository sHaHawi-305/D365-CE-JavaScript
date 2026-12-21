/**
 * Show pause or resume and request an explanation only while pause is selected.
 * @param {object} executionContext Form OnLoad or column OnChange context.
 * @returns {boolean} Whether the rule was applied.
 */
function toggleStatusControls(executionContext) {
    const fields = {
        pause: "your_logic_name_here",
        resume: "your_logic_name_here",
        reason: "your_logic_name_here",
        status: "your_logic_name_here"
    };
    const pausedValue = null; // Set the integer choice value.
    const names = Object.values(fields);
    const form = executionContext?.getFormContext?.();
    if (!form || !Number.isInteger(pausedValue) || new Set(names).size !== names.length) return false;

    const pause = form.getAttribute(fields.pause);
    const status = form.getAttribute(fields.status);
    const reason = form.getAttribute(fields.reason);
    const controls = [fields.pause, fields.resume, fields.reason].map(name => form.getControl(name));
    if (!pause || !status || !reason || controls.some(control => !control)) return false;

    const requested = pause.getValue() === true;
    const canResume = requested && status.getValue() === pausedValue;
    controls[0].setVisible(!canResume);
    controls[1].setVisible(canResume);
    controls[2].setVisible(requested);
    reason.setRequiredLevel(requested ? "required" : "none");
    if (!requested && reason.getValue() != null) reason.setValue(null);
    return true;
}
