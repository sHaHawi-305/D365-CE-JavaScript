/**
 * Restore a saved status and clear the snapshot after applying it.
 * @param {object} context Form context or model-driven form execution context.
 * @returns {boolean} True if the status was restored in the form.
 */
function restoreStatus(context) {
    const statusField = "your_logic_name_here";
    const previousField = "your_logic_name_here";
    const temporaryValue = null; // Set the integer choice value.

    const form = context?.getFormContext?.() ?? context;
    if (!form?.getAttribute || !Number.isInteger(temporaryValue) || statusField === previousField) {
        return false;
    }

    const status = form.getAttribute(statusField);
    const previous = form.getAttribute(previousField);
    const value = previous?.getValue();
    if (status?.getValue() !== temporaryValue || !Number.isInteger(value) || value === temporaryValue) {
        return false;
    }

    const choices = status.getOptions?.();
    if (choices && !choices.some(option => option.value === value)) return false;

    status.setValue(value);
    previous.setValue(null);
    return true;
}
