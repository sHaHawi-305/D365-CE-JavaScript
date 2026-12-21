/**
 * Ask for confirmation before running a record command.
 * @param {object} primaryControl Form context from the command bar.
 * @param {(form: object) => unknown} action Callback to run on confirmation.
 * @returns {Promise<boolean>} False if skipped, cancelled or rejected.
 */
async function confirmCommand(primaryControl, action) {
    "use strict";
    if (!primaryControl || typeof action !== "function") return false;
    try {
        const result = await Xrm.Navigation.openConfirmDialog({
            title: "Confirm action",
            text: "Run this action for the current record?",
            confirmButtonLabel: "Run",
            cancelButtonLabel: "Cancel"
        }, { height: 220, width: 450 });
        if (result?.confirmed !== true) return false;
        return (await action(primaryControl)) !== false;
    } catch {
        return false;
    }
}
