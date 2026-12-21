/**
 * Validate a text column and cancel invalid saves synchronously.
 * @param {object} executionContext OnChange or OnSave event context.
 * @returns {boolean} True for valid or blank input.
 */
function validateDigitField(executionContext) {
    const column = "your_logic_name_here";
    const length = null;
    const prefix = "";

    const form = executionContext.getFormContext();
    const args = executionContext.getEventArgs?.();
    const saving = typeof args?.preventDefault === "function";
    const key = "digits-" + column;
    const attribute = column && column !== "your_logic_name_here" && form.getAttribute(column);
    const configured = attribute && Number.isSafeInteger(length) && length > 0 &&
        typeof prefix === "string" && /^\d*$/.test(prefix) && prefix.length <= length;
    let error = "";
    if (!configured) {
        error = "Check the field validation configuration.";
    } else {
        const value = String(attribute.getValue() ?? "").trim();
        if (value && !/^\d+$/.test(value)) error = "Use digits only.";
        else if (value && value.length !== length) error = `Expected ${length} digits. Received ${value.length}.`;
        else if (value && !value.startsWith(prefix)) error = `The value must begin with ${prefix}.`;
    }

    if (saving && error) args.preventDefault();
    form.ui.clearFormNotification(key);
    if (attribute) {
        attribute.controls.forEach(control => {
            control.clearNotification?.(key);
            if (error) control.setNotification?.(error, key);
        });
    }
    if (error && (saving || !configured)) form.ui.setFormNotification(error, "ERROR", key);
    return !error;
}
