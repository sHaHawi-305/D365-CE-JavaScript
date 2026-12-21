/**
 * Recalculate a single field's requirement from a choice.
 * @param {object} executionContext OnLoad or OnChange event context.
 * @returns {boolean} True if the requirement was set.
 */
function requireFieldByChoice(executionContext) {
    const source = "your_logic_name_here";
    const target = "your_logic_name_here";
    const match = null; // Configure an integer, including zero if appropriate.
    const fallback = "none";
    if (!Number.isInteger(match) || source === target ||
        [source, target].includes("your_logic_name_here")) return false;

    const form = executionContext.getFormContext();
    const choice = form.getAttribute(source);
    const field = form.getAttribute(target);
    if (!choice || !field) return false;
    field.setRequiredLevel(choice.getValue() === match ? "required" : fallback);
    return true;
}
