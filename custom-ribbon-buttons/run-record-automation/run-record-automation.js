/**
 * Post the saved row ID to a configured flow API.
 * @param {object} primaryControl Form context from a command bar button.
 * @returns {Promise<boolean>} Whether the API accepted the request.
 */
async function runRecordAutomation(primaryControl) {
    "use strict";
    const flowApi = "your_flow_api";
    const names = { input: "your_logic_name_here" };
    const askFirst = true;
    if (!names.input.trim() || names.input === "your_logic_name_here") return false;
    try {
        const endpoint = new URL(flowApi);
        if (endpoint.protocol !== "https:" || endpoint.username || endpoint.password ||
            endpoint.search || endpoint.hash) return false;
    } catch {
        return false;
    }

    const form = primaryControl;
    const entity = form?.data?.entity;
    const recordId = entity?.getId()?.replace(/[{}]/g, "");
    const notify = async (message, level) => {
        try {
            return await Xrm.App.addGlobalNotification({ type: 2, message, level, showCloseButton: true });
        } catch {
            return null;
        }
    };

    if (!recordId || entity.getIsDirty()) {
        await notify("Save this record before running the action.", 3);
        return false;
    }

    let pending;
    try {
        if (askFirst) {
            const result = await Xrm.Navigation.openConfirmDialog({
                title: "Confirm action",
                text: "Run the automation for this saved record?"
            });
            if (result?.confirmed !== true) return false;
        }
        pending = await notify("Sending request…", 4);
        if (entity.getIsDirty() || entity.getId()?.replace(/[{}]/g, "") !== recordId) {
            await notify("The form changed. Check the record and try again.", 3);
            return false;
        }
        const response = await fetch(flowApi, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ [names.input]: recordId }),
            redirect: "error"
        });
        if (!response.ok) throw new Error();
    } catch {
        await notify("The action could not be confirmed. Check its status before retrying.", 2);
        return false;
    } finally {
        if (pending) {
            try {
                await Xrm.App.clearGlobalNotification(pending);
            } catch {
                // The banner may have been dismissed manually.
            }
        }
    }

    try {
        if (entity.getIsDirty() || entity.getId()?.replace(/[{}]/g, "") !== recordId) {
            await notify("Request accepted. Refresh manually when ready.", 3);
        } else {
            await form.data.refresh(false);
            form.ui.refreshRibbon();
            const success = await notify("Request accepted.", 1);
            if (success) {
                setTimeout(async () => {
                    try {
                        await Xrm.App.clearGlobalNotification(success);
                    } catch {
                        // The banner may already be gone.
                    }
                }, 10000);
            }
        }
    } catch {
        await notify("Request accepted. Refresh the form manually.", 3);
    }
    return true;
}
