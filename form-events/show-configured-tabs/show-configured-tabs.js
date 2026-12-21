/**
 * Restore a set of form tabs without changing unrelated tabs.
 * @param {object} executionContext Form event context.
 * @param {string[]} [tabNames] Names of the tabs to show.
 * @returns {number} Number of existing tabs processed.
 */
function showConfiguredTabs(executionContext, tabNames = [
    "your_logic_name_here",
    "your_logic_name_here"
]) {
    if (!Array.isArray(tabNames)) return 0;
    const tabs = executionContext.getFormContext().ui.tabs;
    let count = 0;
    for (const name of new Set(tabNames)) {
        if (!name || name === "your_logic_name_here") continue;
        const tab = tabs.get(name);
        if (tab) {
            tab.setVisible(true);
            count++;
        }
    }
    return count;
}
