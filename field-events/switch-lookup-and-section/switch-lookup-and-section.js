/**
 * Use a choice and a lookup to decide whether to display a lookup control, a related section or neither.
 * @param {object} executionContext Model-driven form event context.
 * @returns {boolean} Whether the rule was applied.
 */
function switchLookupAndSection(executionContext) {
    "use strict";

    const names = {
        choiceColumn: "your_logic_name_here",
        lookupColumn: "your_logic_name_here",
        lookupControl: "your_logic_name_here",
        tab: "your_logic_name_here",
        section: "your_logic_name_here"
    };
    const eligibleValues = [];

    if (Object.values(names).some(name => !name.trim() || name === "your_logic_name_here")) {
        return false;
    }
    if (!eligibleValues.length || !eligibleValues.every(Number.isInteger)) return false;

    const form = executionContext?.getFormContext?.();
    if (!form) return false;
    const choice = form.getAttribute(names.choiceColumn);
    const lookup = form.getAttribute(names.lookupColumn);
    const control = form.getControl(names.lookupControl);
    const section = form.ui.tabs.get(names.tab)?.sections.get(names.section);
    if (!choice || !lookup || !control || !section) return false;

    const eligible = eligibleValues.includes(choice.getValue());
    const hasSelection = Boolean(lookup.getValue()?.length);
    control.setVisible(eligible && hasSelection);
    section.setVisible(eligible && !hasSelection);
    return true;
}
