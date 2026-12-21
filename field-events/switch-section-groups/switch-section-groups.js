/**
 * Display two sections together or a single alternate section according to a Choice column.
 * @param {object} executionContext Model-driven form event context.
 * @returns {boolean} Whether the rule was applied.
 */
function switchSectionGroups(executionContext) {
    "use strict";

    const names = {
        choiceColumn: "your_logic_name_here",
        tab: "your_logic_name_here",
        firstSection: "your_logic_name_here",
        secondSection: "your_logic_name_here",
        alternateSection: "your_logic_name_here"
    };
    const pairValue = null;
    const alternateValue = null;

    if (Object.values(names).some(name => !name.trim() || name === "your_logic_name_here")) {
        return false;
    }
    if (!Number.isInteger(pairValue) || !Number.isInteger(alternateValue) ||
        pairValue === alternateValue) return false;
    const targets = [names.firstSection, names.secondSection, names.alternateSection];
    if (new Set(targets).size !== targets.length) return false;

    const form = executionContext?.getFormContext?.();
    if (!form) return false;
    const selected = form.getAttribute(names.choiceColumn)?.getValue();
    if (selected !== pairValue && selected !== alternateValue) return false;

    const sections = form.ui.tabs.get(names.tab)?.sections;
    const [first, second, alternate] = targets.map(name => sections?.get(name));
    if (!first || !second || !alternate) return false;

    const showPair = selected === pairValue;
    first.setVisible(showPair);
    second.setVisible(showPair);
    alternate.setVisible(!showPair);
    return true;
}
