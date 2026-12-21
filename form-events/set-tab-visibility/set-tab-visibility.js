/**
 * Show or hide one configured form tab.
 * @param {object} executionContext Form event context.
 * @param {string} [tabName] Form tab name.
 * @param {boolean} [visible] Desired visibility.
 * @returns {boolean} Whether the control was updated.
 */
function setTabVisibility(executionContext, tabName = "your_logic_name_here", visible = true) {
    if (!tabName || tabName === "your_logic_name_here" || typeof visible !== "boolean") {
        return false;
    }
    const tab = executionContext.getFormContext().ui.tabs.get(tabName);
    if (!tab) return false;
    tab.setVisible(visible);
    return true;
}
