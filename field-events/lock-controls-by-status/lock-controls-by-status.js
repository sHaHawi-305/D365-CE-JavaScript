/**
 * Lock a list of controls only when both the switch and status match.
 * @param {object} executionContext Form OnLoad or column OnChange context.
 * @returns {number} Count of controls updated.
 */
function lockControlsByStatus(executionContext) {
    const switchField = "your_logic_name_here";
    const statusField = "your_logic_name_here";
    const controls = ["your_logic_name_here"];
    const lockedValue = null; // Set the integer choice value.

    const form = executionContext?.getFormContext?.();
    if (!form || !Number.isInteger(lockedValue) || switchField === statusField) return 0;

    const flag = form.getAttribute(switchField);
    const status = form.getAttribute(statusField);
    if (!flag || !status) return 0;

    const locked = flag.getValue() === true && status.getValue() === lockedValue;
    let count = 0;
    for (const name of new Set(controls)) {
        const control = form.getControl(name);
        if (!control?.setDisabled) continue;
        control.setDisabled(locked);
        count++;
    }
    return count;
}
