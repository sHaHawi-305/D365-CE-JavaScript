/**
 * Distinguish empty input from valid falsy values in form data.
 * @param {*} value Raw result from an attribute's getValue method.
 * @returns {boolean} True for populated input, including false and zero.
 */
function hasFieldValue(value) {
    if (value == null) return false;
    if (typeof value === "string") return value.trim().length > 0;
    if (Array.isArray(value)) return value.length > 0;
    return true;
}
