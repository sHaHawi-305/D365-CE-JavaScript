/**
 * Require one started row with no completion flag.
 * @param {Array<{Data: object}>} selectedItems Rows with two Boolean columns.
 * @returns {boolean} Whether the command may be enabled.
 */
function canCompleteSelection(selectedItems) {
    const startedColumn = "your_logic_name_here";
    const completedColumn = "your_logic_name_here";
    if (!Array.isArray(selectedItems) || selectedItems.length !== 1 ||
        startedColumn === completedColumn ||
        [startedColumn, completedColumn].some(name => !name || name === "your_logic_name_here")) {
        return false;
    }

    const row = selectedItems[0]?.Data;
    const started = row?.[startedColumn];
    const completed = row?.[completedColumn];
    return (started === true || started === 1) &&
        (completed === false || completed === 0 || completed === null);
}
