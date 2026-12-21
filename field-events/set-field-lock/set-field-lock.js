/**
 * Set the disabled state of every available control bound to a column.
 * @param {object} formContext Model-driven form context.
 * @param {string} column Column logical name.
 * @param {boolean} locked Desired disabled state.
 * @returns {number} Number of controls updated.
 */
function setFieldLock(formContext, column, locked) {
    if (!column || column === "your_logic_name_here" || typeof locked !== "boolean") return 0;
    let count = 0;
    const controls = formContext.getAttribute(column)?.controls;
    const update = control => {
        if (typeof control?.setDisabled !== "function") return;
        control.setDisabled(locked);
        count++;
    };
    if (controls?.forEach) controls.forEach(update);
    else update(formContext.getControl(column));
    return count;
}
