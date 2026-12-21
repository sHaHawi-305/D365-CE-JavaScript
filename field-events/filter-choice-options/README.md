# Filter dependent choice options

`filterChoiceOptions(executionContext)` rebuilds a single-select dropdown using the value of another Choice column. It reads localized labels from the target column and orders them according to the configured rules.

## Configure and register

1. In [filter-choice-options.js](filter-choice-options.js), edit the `config` object. Replace each `your_logic_name_here` with the corresponding source column, target column and target control name.
2. Assign `rules` a numeric mapping such as `new Map([[101, [201, 202]], [102, [202]]])`. Use the numeric values from your environment. Unmapped source values produce an empty list.
3. Keep `resetSelection` false to preserve valid selections. Set it to true to clear every previous choice when the handler runs. In that mode, register only on **OnChange** if values should survive a form reload.
4. Register `filterChoiceOptions` on the source **OnChange** event and optionally on form **OnLoad**. Pass the execution context.

The handler returns `false` and makes no changes when configuration is incomplete, components are unavailable or a requested option is missing from the target column. It sets invalid selections to null without firing another OnChange event.

## Check in a test form

Using the illustrative mapping, select source 101 and target 201. Switch the source to 102 and confirm only option 202 remains and the selection clears. Choose 202 and switch back to 101. The valid selection should remain unless forced reset is enabled.
