/**
 * Relax field requirements on the create form where this handler is registered.
 * @param {object} executionContext Form OnLoad event context.
 * @returns {number} Number of attributes updated.
 */
function relaxCreateRequirements(executionContext) {
    const columns = ["your_logic_name_here"];
    const level = "none";
    const form = executionContext.getFormContext();
    if (form.ui.getFormType() !== 1 || !["none", "recommended"].includes(level) ||
        columns.some(name => !name || name === "your_logic_name_here")) return 0;

    let count = 0;
    for (const name of new Set(columns)) {
        const attribute = form.getAttribute(name);
        if (!attribute) continue;
        attribute.setRequiredLevel(level);
        count++;
    }
    return count;
}
