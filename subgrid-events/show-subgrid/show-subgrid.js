/**
 * Show at most one of two subgrids, based on a Choice or Choices value.
 * @param {object} executionContext Form OnLoad or column OnChange context.
 * @returns {boolean} True when both controls were updated.
 */
function showSubgrid(executionContext) {
    const config = {
        sourceColumn: "your_logic_name_here",
        firstControl: "your_logic_name_here",
        secondControl: "your_logic_name_here",
        firstValues: [],
        secondValues: []
    };

    const { sourceColumn, firstControl, secondControl, firstValues, secondValues } = config;
    const names = [sourceColumn, firstControl, secondControl];
    const groups = [firstValues, secondValues];
    if (names.some(name => !name.trim() || name === "your_logic_name_here") ||
        firstControl === secondControl ||
        groups.some(group => !group.length || !group.every(Number.isInteger))) {
        return false;
    }

    const form = executionContext.getFormContext();
    const source = form.getAttribute(sourceColumn);
    const first = form.getControl(firstControl);
    const second = form.getControl(secondControl);
    if (!source || !first || !second) return false;

    const raw = source.getValue();
    const selected = Array.isArray(raw) ? raw : [raw];
    const showFirst = selected.some(value => firstValues.includes(value));
    const showSecond = !showFirst && selected.some(value => secondValues.includes(value));
    first.setVisible(showFirst);
    second.setVisible(showSecond);
    return true;
}
