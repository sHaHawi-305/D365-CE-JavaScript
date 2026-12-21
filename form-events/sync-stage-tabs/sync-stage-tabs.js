/**
 * Manage a form's tab visibility during process navigation.
 * @param {object} executionContext Form event context.
 * @returns {boolean} Whether an active stage was evaluated.
 */
function syncStageTabs(executionContext) {
    const firstStage = "your_logic_name_here";
    const nextStage = "your_logic_name_here";
    const knownStages = [firstStage, nextStage];
    const rules = [
        { name: "your_logic_name_here", stages: [] },
        { name: "your_logic_name_here", stages: [nextStage] }
    ];
    const incomplete = value => !value || value === "your_logic_name_here";
    if (knownStages.some(incomplete) || rules.some(rule =>
        incomplete(rule.name) || rule.stages.some(stage => !knownStages.includes(stage))
    )) return false;

    const form = executionContext.getFormContext();
    const process = form.data.process;
    if (!process) return false;
    if (executionContext.getEventSource?.() !== process) {
        process.removeOnStageChange(syncStageTabs);
        process.addOnStageChange(syncStageTabs);
    }
    const active = process.getActiveStage();
    if (!active) return false;

    const stage = active.getName();
    for (const { name, stages } of rules) {
        const visible = !knownStages.includes(stage) || !stages.length || stages.includes(stage);
        form.ui.tabs.get(name)?.setVisible(visible);
    }
    return true;
}
