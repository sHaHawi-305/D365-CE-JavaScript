/**
 * Remove field notifications and the corresponding form banner.
 * @param {object} formContext Model-driven form context.
 * @param {string[]} controls Control names, or [] for the banner only.
 * @param {string} key Field notification ID.
 * @param {string} [bannerKey] Form notification ID, defaults to key.
 * @returns {boolean} True if the cleanup ran.
 */
function clearValidationErrors(formContext, controls, key, bannerKey = key) {
    if (!key || !bannerKey || !Array.isArray(controls) ||
        controls.some(name => !name || name === "your_logic_name_here")) return false;
    for (const name of new Set(controls)) {
        formContext.getControl(name)?.clearNotification?.(key);
    }
    formContext.ui.clearFormNotification(bannerKey);
    return true;
}
