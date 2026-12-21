/**
 * Snapshot the current choice before moving into a temporary status.
 * @param {object} context Form context or model-driven form execution context.
 * @returns {boolean} True only if a whole number was written.
 */
function captureStatus(context) {
    const statusField = "your_logic_name_here";
    const previousField = "your_logic_name_here";
    const temporaryValue = null; // Set the integer choice value.

    const form = context?.getFormContext?.() ?? context;
    if (!form?.getAttribute || !Number.isInteger(temporaryValue) || statusField === previousField) {
        return false;
    }

    const current = form.getAttribute(statusField)?.getValue();
    const previous = form.getAttribute(previousField);
    if (!previous || !Number.isInteger(current) || current === temporaryValue) {
        return false;
    }

    previous.setValue(current);
    return true;
}
