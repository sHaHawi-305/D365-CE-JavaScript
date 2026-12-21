/**
 * Show a section only when a Yes/No column is true.
 * @param {object} executionContext Model-driven form event context.
 * @returns {boolean} Whether the rule was applied.
 */
function toggleSectionByFlag(executionContext) {
    "use strict";

    const names = {
        flagColumn: "your_logic_name_here",
        tab: "your_logic_name_here",
        section: "your_logic_name_here"
    };

    if (Object.values(names).some(name => !name.trim() || name === "your_logic_name_here")) {
        return false;
    }

    const form = executionContext?.getFormContext?.();
    if (!form) return false;
    const flag = form.getAttribute(names.flagColumn);
    const section = form.ui.tabs.get(names.tab)?.sections.get(names.section);
    if (!flag || !section) return false;

    section.setVisible(flag.getValue() === true);
    return true;
}
