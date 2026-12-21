/**
 * Compare a changed grid choice against a saved value on the same row.
 * @param {object} executionContext Editable grid column OnChange context.
 * @returns {Promise<boolean|null>} True for valid, false for rejected, null if skipped.
 */
async function validateGridChoice(executionContext) {
    const config = {
        table: "your_logic_name_here",
        sourceColumn: "your_logic_name_here",
        targetColumn: "your_logic_name_here",
        rules: new Map(),
        labels: new Map()
    };
    const { table, sourceColumn, targetColumn, rules, labels } = config;
    if ([table, sourceColumn, targetColumn].some(key =>
        key === "your_logic_name_here" || !/^[a-z][a-z0-9_]*$/i.test(key)) ||
        sourceColumn === targetColumn || !rules.size) return null;
    for (const [key, values] of rules) {
        if (!Number.isInteger(key) || !Array.isArray(values) ||
            !values.every(Number.isInteger)) return null;
    }

    const field = executionContext.getEventSource();
    if (field?.getName?.() !== targetColumn) return null;
    const choice = field.getValue();
    const row = field.getParent();
    const id = row.getId()?.replace(/[{}]/g, "");
    if (!Number.isInteger(choice) || !id ||
        (row.getEntityName && row.getEntityName() !== table)) return null;

    let record;
    try {
        record = await Xrm.WebApi.retrieveRecord(table, id, "?$select=" + sourceColumn);
        if (record[sourceColumn] === undefined) throw new Error("Missing column");
    } catch {
        await Xrm.Navigation.openAlertDialog({
            text: "The row could not be checked. Review your selection before saving."
        });
        return null;
    }

    // Leave newer edits untouched if the user moved on during the request.
    if (field.getValue() !== choice ||
        field.getParent().getId()?.replace(/[{}]/g, "") !== id) return null;
    const allowed = rules.get(record[sourceColumn]) ?? [];
    if (allowed.includes(choice)) return true;

    field.setValue(null);
    const names = [...new Set(allowed)].map(value => labels.get(value) || String(value));
    await Xrm.Navigation.openAlertDialog({
        title: "Unavailable choice",
        text: names.length
            ? "Choose one of these options instead.\n\n" + names.join("\n")
            : "No options are available for the current row."
    });
    return false;
}
