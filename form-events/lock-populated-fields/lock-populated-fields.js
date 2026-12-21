/**
 * Lock populated columns for a configured state on a saved row.
 * @param {object} executionContext Form OnLoad or PostSave event context.
 * @returns {number} Number of controls disabled.
 */
function lockPopulatedFields(executionContext) {
    const stateColumn = "your_logic_name_here";
    const matchingState = null;
    const columns = ["your_logic_name_here"];

    if (!Number.isInteger(matchingState) ||
        [stateColumn, ...columns].some(name => !name || name === "your_logic_name_here")) return 0;
    const form = executionContext.getFormContext();
    if (executionContext.getEventArgs?.()?.getIsSaveSuccess?.() === false ||
        !form.data.entity.getId() || form.getAttribute(stateColumn)?.getValue() !== matchingState) return 0;

    let count = 0;
    for (const name of new Set(columns)) {
        const attribute = form.getAttribute(name);
        const value = attribute?.getValue();
        if (value == null || (typeof value === "string" && !value.trim()) ||
            (Array.isArray(value) && !value.length)) continue;

        attribute.controls.forEach(control => {
            if (!control.setDisabled) return;
            control.setDisabled(true);
            count++;
        });
    }
    return count;
}
