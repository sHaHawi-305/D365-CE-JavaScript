/**
 * Show a pair of sections when one choice matches and hide both otherwise.
 * @param {object} executionContext Model-driven form event context.
 * @returns {boolean} Whether the rule was applied.
 */
function toggleSectionsByChoice(executionContext) {
    "use strict";

    const names = {
        choiceColumn: "your_logic_name_here",
        tab: "your_logic_name_here",
        firstSection: "your_logic_name_here",
        secondSection: "your_logic_name_here"
    };
    const visibleValue = null;

    if (Object.values(names).some(name => !name.trim() || name === "your_logic_name_here")) {
        return false;
    }
    if (!Number.isInteger(visibleValue) || names.firstSection === names.secondSection) return false;

    const form = executionContext?.getFormContext?.();
    if (!form) return false;
    const choice = form.getAttribute(names.choiceColumn);
    const sections = form.ui.tabs.get(names.tab)?.sections;
    const first = sections?.get(names.firstSection);
    const second = sections?.get(names.secondSection);
    if (!choice || !first || !second) return false;

    const visible = choice.getValue() === visibleValue;
    first.setVisible(visible);
    second.setVisible(visible);
    return true;
}
