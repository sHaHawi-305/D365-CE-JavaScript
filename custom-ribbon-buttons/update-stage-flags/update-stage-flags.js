/**
 * Recheck a row and optional related record before a two-stage update.
 * @param {object} primaryControl Form or grid to refresh when safe.
 * @param {string[]} selectedIds Exactly one selected row ID.
 * @param {boolean} start True for start, false for completion.
 * @returns {Promise<boolean>} True if Dataverse accepted the update.
 */
async function updateStageFlags(primaryControl, selectedIds, start) {
    const fields = {
        table: "your_logic_name_here",
        started: "your_logic_name_here",
        startedAt: "your_logic_name_here",
        completed: "your_logic_name_here",
        completedAt: "your_logic_name_here"
    };
    const related = {
        enabled: false,
        lookup: "your_logic_name_here",
        table: "your_logic_name_here",
        state: "your_logic_name_here",
        decision: "your_logic_name_here",
        evidence: "your_logic_name_here",
        warningState: null,
        acceptedDecision: null
    };

    const names = Object.values(fields);
    if (related.enabled) names.push(related.lookup, related.table, related.state, related.decision, related.evidence);
    if (names.some(name => !name || name === "your_logic_name_here") ||
        new Set([fields.started, fields.startedAt, fields.completed, fields.completedAt]).size !== 4 ||
        (related.enabled && (!Number.isInteger(related.warningState) ||
            !Number.isInteger(related.acceptedDecision) ||
            new Set([related.state, related.decision, related.evidence]).size !== 3))) {
        await Xrm.Navigation.openAlertDialog({ text: "Configure the command before use." });
        return false;
    }

    if (typeof start !== "boolean" || !Array.isArray(selectedIds) ||
        selectedIds.length !== 1 || typeof selectedIds[0] !== "string") return false;
    const id = selectedIds[0].replace(/[{}]/g, "").trim();
    if (!id) return false;
    try {
        const columns = [fields.started, fields.completed];
        const lookupKey = `_${related.lookup}_value`;
        if (related.enabled) columns.push(lookupKey);
        const row = await Xrm.WebApi.retrieveRecord(fields.table, id, "?$select=" + columns.join(","));
        const started = row[fields.started];
        const completed = row[fields.completed];
        const flags = [false, true, 0, 1, null];
        if (!flags.includes(started) || !flags.includes(completed) ||
            (start ? Boolean(started) : (!started || completed))) {
            await Xrm.Navigation.openAlertDialog({ text: "The current state prevents this action." });
            return false;
        }

        if (related.enabled && row[lookupKey]) {
            const select = [related.state, related.decision, related.evidence].join(",");
            const other = await Xrm.WebApi.retrieveRecord(related.table, row[lookupKey], "?$select=" + select);
            if (other[related.state] === related.warningState &&
                other[related.decision] !== related.acceptedDecision && !other[related.evidence]) {
                const warning = await Xrm.Navigation.openConfirmDialog({
                    text: "The linked record needs review. Continue anyway?"
                });
                if (!warning.confirmed) return false;
            }
        }

        const result = await Xrm.Navigation.openConfirmDialog({
            text: start ? "Start this row?" : "Complete this row?"
        });
        if (!result.confirmed) return false;
        const now = new Date().toISOString();
        const changes = start ? {
            [fields.started]: true, [fields.startedAt]: now,
            [fields.completed]: false, [fields.completedAt]: null
        } : {
            [fields.completed]: true, [fields.completedAt]: now
        };

        Xrm.Utility.showProgressIndicator("Updating the row...");
        try {
            await Xrm.WebApi.updateRecord(fields.table, id, changes);
        } finally {
            Xrm.Utility.closeProgressIndicator();
        }
    } catch {
        await Xrm.Navigation.openErrorDialog({ message: "Unable to confirm the update. Refresh before retrying." });
        return false;
    }

    try {
        if (primaryControl?.refresh) await primaryControl.refresh();
        else if (primaryControl?.data?.entity?.getIsDirty?.() === false) await primaryControl.data.refresh(false);
    } catch {
        await Xrm.Navigation.openAlertDialog({ text: "The row was updated. Refresh the view manually." });
    }
    return true;
}
