/**
 * Change the required level for a column present on the form.
 * @param {object} formContext Model-driven form context.
 * @param {string} column Column logical name.
 * @param {"none"|"recommended"|"required"} level New form requirement.
 * @returns {boolean} True when the attribute was updated.
 */
function setFieldRequirement(formContext, column, level) {
    if (!column || column === "your_logic_name_here" ||
        !["required", "recommended", "none"].includes(level)) return false;
    const attribute = formContext.getAttribute(column);
    if (!attribute) return false;
    attribute.setRequiredLevel(level);
    return true;
}
