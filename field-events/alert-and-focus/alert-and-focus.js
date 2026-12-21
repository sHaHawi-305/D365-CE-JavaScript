/**
 * Show an alert and move focus to the field requiring attention.
 * @param {object} formContext Model-driven form context.
 * @param {string} controlName Name of the control to focus.
 * @param {string} message Plain text alert.
 * @returns {Promise<boolean>} Whether a control received a focus request.
 */
async function alertAndFocus(formContext, controlName, message) {
    if (!message || !controlName || controlName === "your_logic_name_here") return false;
    await Xrm.Navigation.openAlertDialog({ title: "Check your input", text: message });
    const control = formContext.getControl(controlName);
    if (!control?.setFocus || control.getDisabled?.() || control.getVisible?.() === false) return false;
    control.setFocus();
    return true;
}
