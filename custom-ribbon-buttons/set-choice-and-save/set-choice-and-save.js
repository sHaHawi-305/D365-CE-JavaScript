/**
 * Apply a command-specific choice and save the form.
 * @param {object} primaryControl Model-driven form context.
 * @param {number} targetValue Configured choice value.
 * @returns {Promise<boolean>} Whether the save completed.
 */
async function setChoiceAndSave(primaryControl, targetValue) {
    const column = "your_logic_name_here";
    if (column === "your_logic_name_here" || !Number.isInteger(targetValue)) return false;
    const field = primaryControl?.getAttribute?.(column);
    if (!field || !field.getOptions().some(option => option.value === targetValue)) {
        await Xrm.Navigation.openAlertDialog({ text: "This choice is unavailable on the form." });
        return false;
    }

    const previous = field.getValue();
    try {
        field.setValue(targetValue);
        await primaryControl.data.save();
        return true;
    } catch {
        if (field.getValue() === targetValue) field.setValue(previous);
        await Xrm.Navigation.openAlertDialog({ text: "The change could not be saved." });
        return false;
    }
}
