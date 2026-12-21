/**
 * Attach one validation message to every available target control.
 * @param {object} formContext Model-driven form context.
 * @param {string[]} controls Control names on the form.
 * @param {string} message Plain text explaining the correction.
 * @param {string} key Stable notification ID specific to this rule.
 * @returns {number} Number of controls that accepted the message.
 */
function showFieldErrors(formContext, controls, message, key) {
    if (!key || !message || !Array.isArray(controls) ||
        controls.some(name => !name || name === "your_logic_name_here")) return 0;
    let count = 0;
    for (const name of new Set(controls)) {
        const control = formContext.getControl(name);
        if (!control?.setNotification) continue;
        control.clearNotification(key);
        if (control.setNotification(message, key)) count++;
    }
    return count;
}
