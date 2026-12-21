/**
 * Show inline feedback and stop invalid saves for a pair of date fields.
 * @param {object} executionContext OnChange or OnSave event context.
 * @returns {boolean} True when the range is valid or incomplete.
 */
function validateDateFields(executionContext) {
    const startColumn = "your_logic_name_here";
    const endColumn = "your_logic_name_here";
    const alertOnSave = false;

    const form = executionContext.getFormContext();
    const args = executionContext.getEventArgs?.();
    const saving = typeof args?.preventDefault === "function";
    const key = "range-" + startColumn + "-" + endColumn;
    const fields = [startColumn, endColumn].map(name =>
        name && name !== "your_logic_name_here" ? form.getAttribute(name) : null
    );
    const configured = startColumn !== endColumn && fields.every(Boolean);
    let error = "";
    if (!configured) {
        error = "Check the date field configuration.";
    } else {
        const [start, end] = fields.map(field => field.getValue());
        if (start != null && end != null) {
            const first = start.getTime?.();
            const last = end.getTime?.();
            if (!Number.isFinite(first) || !Number.isFinite(last)) error = "Enter two valid dates.";
            else if (last <= first) error = "The end must be later than the start.";
        }
    }

    if (saving && error) args.preventDefault();
    form.ui.clearFormNotification(key);
    for (const field of fields) {
        field?.controls.forEach(control => {
            control.clearNotification?.(key);
            if (error) control.setNotification?.(error, key);
        });
    }
    if (error && (saving || !configured)) form.ui.setFormNotification(error, "ERROR", key);
    if (error && saving && configured && alertOnSave) {
        Xrm.Navigation.openAlertDialog({ text: error }).then(() => {
            const control = form.getControl(endColumn);
            if (control?.getVisible() && !control.getDisabled()) control.setFocus();
        }).catch(() => { /* The form banner still explains the correction. */ });
    }
    return !error;
}
