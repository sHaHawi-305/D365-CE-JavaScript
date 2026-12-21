/**
 * Rebuild a dependent dropdown from a source Choice on the current form.
 * @param {object} executionContext Form OnLoad or source column OnChange context.
 * @returns {boolean} True when the dependent dropdown was rebuilt.
 */
function filterChoiceOptions(executionContext) {
    const config = {
        sourceColumn: "your_logic_name_here",
        targetColumn: "your_logic_name_here",
        targetControl: "your_logic_name_here",
        rules: new Map(),
        resetSelection: false
    };

    const { sourceColumn, targetColumn, targetControl, rules } = config;
    const names = [sourceColumn, targetColumn, targetControl];
    if (names.some(name => !name.trim() || name === "your_logic_name_here") ||
        sourceColumn === targetColumn || !rules.size) return false;
    for (const [key, values] of rules) {
        if (!Number.isInteger(key) || !Array.isArray(values) ||
            !values.every(Number.isInteger)) return false;
    }

    const form = executionContext.getFormContext();
    const source = form.getAttribute(sourceColumn);
    const target = form.getAttribute(targetColumn);
    const dropdown = form.getControl(targetControl);
    if (!source || !target || !dropdown) return false;

    // Read column metadata before changing the options visible on this control.
    const options = new Map(target.getOptions().map(option => [option.value, option]));
    const allowed = new Set(rules.get(source.getValue()) ?? []);
    if ([...allowed].some(value => !options.has(value))) return false;

    const current = target.getValue();
    dropdown.clearOptions();
    for (const value of allowed) dropdown.addOption(options.get(value));
    if (current != null && (config.resetSelection || !allowed.has(current))) {
        target.setValue(null);
    }
    return true;
}
