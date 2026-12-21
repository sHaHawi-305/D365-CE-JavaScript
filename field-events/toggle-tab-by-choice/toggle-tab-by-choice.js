/**
 * Show a tab for any of the configured choices and hide it for all other values.
 * @param {object} executionContext Model-driven form event context.
 * @returns {boolean} Whether the rule was applied.
 */
function toggleTabByChoice(executionContext) {
    "use strict";

    const names = {
        choiceColumn: "your_logic_name_here",
        tab: "your_logic_name_here"
    };
    const visibleValues = [];

    if (Object.values(names).some(name => !name.trim() || name === "your_logic_name_here")) {
        return false;
    }
    if (!visibleValues.length || !visibleValues.every(Number.isInteger)) return false;

    const form = executionContext?.getFormContext?.();
    if (!form) return false;
    const choice = form.getAttribute(names.choiceColumn);
    const tab = form.ui.tabs.get(names.tab);
    if (!choice || !tab) return false;

    tab.setVisible(visibleValues.includes(choice.getValue()));
    return true;
}
