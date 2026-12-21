/**
 * Read a raw value from a column that may be absent from the form.
 * @param {object} formContext Model-driven form context.
 * @param {string} [column] Column logical name.
 * @returns {*} Raw value, or null if unavailable.
 */
function getFieldValue(formContext, column = "your_logic_name_here") {
    if (!column || column === "your_logic_name_here") return null;
    return formContext.getAttribute(column)?.getValue() ?? null;
}
