/**
 * Check the current user's roles and optionally the form's state value.
 * @param {object} [primaryControl] Form context for a state-aware rule.
 * @returns {boolean} Whether to enable the command.
 */
function canRunCommand(primaryControl) {
    const roleName = "your_logic_name_here";
    const checkState = false;
    const stateColumn = "your_logic_name_here";
    const allowedValue = null;
    if (!roleName.trim() || roleName === "your_logic_name_here") return false;
    try {
        const roles = Xrm.Utility.getGlobalContext().userSettings.roles.getAll();
        const allowed = roles.some(role =>
            role?.name?.trim().toLowerCase() === roleName.trim().toLowerCase()
        );
        if (!allowed || !checkState) return allowed;
        if (stateColumn === "your_logic_name_here" || !Number.isInteger(allowedValue)) return false;
        return primaryControl?.getAttribute?.(stateColumn)?.getValue() === allowedValue;
    } catch {
        return false;
    }
}
