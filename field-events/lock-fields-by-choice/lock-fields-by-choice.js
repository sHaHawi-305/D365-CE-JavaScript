/**
 * Apply a read-only rule to selected controls.
 * @param {object} executionContext OnLoad or OnChange event context.
 * @returns {number} Number of controls processed.
 */
function lockFieldsByChoice(executionContext) {
    const source = "your_logic_name_here";
    const targets = ["your_logic_name_here"];
    const lockedValues = []; // Add one or more integer values.
    const unlockOthers = false;
    if (source === "your_logic_name_here" || !lockedValues.length ||
        !lockedValues.every(Number.isInteger)) return 0;

    const form = executionContext.getFormContext();
    const choice = form.getAttribute(source);
    if (!choice) return 0;
    const locked = lockedValues.includes(choice.getValue());
    if (!locked && !unlockOthers) return 0;

    let count = 0;
    for (const name of new Set(targets)) {
        if (!name || name === "your_logic_name_here") continue;
        const control = form.getControl(name);
        if (!control?.setDisabled) continue;
        control.setDisabled(locked);
        count++;
    }
    return count;
}
