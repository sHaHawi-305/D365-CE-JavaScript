/**
 * Display an error banner for a failed validation rule.
 * @param {object} formContext Model-driven form context.
 * @param {string} message Plain text correction.
 * @param {string} key Stable form notification ID.
 * @returns {boolean} True if the form accepted the banner.
 */
function showFormBanner(formContext, message, key) {
    if (!message || !key) return false;
    formContext.ui.clearFormNotification(key);
    return formContext.ui.setFormNotification(message, "ERROR", key);
}
