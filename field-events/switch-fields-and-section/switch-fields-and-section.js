/**
 * Switch between two controls and a section based on a single choice.
 * @param {object} executionContext Model-driven form event context.
 * @returns {boolean} Whether the rule was applied.
 */
function switchFieldsAndSection(executionContext) {
    "use strict";

    const names = {
        choiceColumn: "your_logic_name_here",
        tab: "your_logic_name_here",
        section: "your_logic_name_here",
        firstControl: "your_logic_name_here",
        secondControl: "your_logic_name_here",
        firstColumn: "your_logic_name_here",
        secondColumn: "your_logic_name_here"
    };
    const fieldsValue = null;
    const sectionValue = null;
    const clearHiddenValues = false;

    if (Object.values(names).some(name => !name.trim() || name === "your_logic_name_here")) {
        return false;
    }
    if (!Number.isInteger(fieldsValue) || !Number.isInteger(sectionValue) ||
        fieldsValue === sectionValue || names.firstControl === names.secondControl ||
        names.firstColumn === names.secondColumn) return false;

    const form = executionContext?.getFormContext?.();
    if (!form) return false;
    const selected = form.getAttribute(names.choiceColumn)?.getValue();
    if (selected !== fieldsValue && selected !== sectionValue) return false;

    const section = form.ui.tabs.get(names.tab)?.sections.get(names.section);
    const controls = [form.getControl(names.firstControl), form.getControl(names.secondControl)];
    const fields = [form.getAttribute(names.firstColumn), form.getAttribute(names.secondColumn)];
    if (!section || controls.some(c => !c) || fields.some(f => !f)) return false;

    const showFields = selected === fieldsValue;
    section.setVisible(!showFields);
    controls.forEach(control => control.setVisible(showFields));
    if (!showFields && clearHiddenValues) {
        fields.forEach(field => field.setValue(null));
    }
    return true;
}
