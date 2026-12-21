/**
 * Allow the command only if each selected row is unstarted.
 * @param {Array<{Data: object}>} selectedItems Rows including the Boolean column.
 * @returns {boolean} Whether the command may be enabled.
 */
function canStartSelection(selectedItems) {
    const startedColumn = "your_logic_name_here";
    if (!startedColumn || startedColumn === "your_logic_name_here" ||
        !Array.isArray(selectedItems) || !selectedItems.length) return false;
    return selectedItems.every(row => {
        const flag = row?.Data?.[startedColumn];
        return flag === false || flag === 0 || flag === null;
    });
}
