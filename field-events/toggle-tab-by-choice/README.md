# Toggle a tab by choice

Show a tab for any of the configured choices and hide it for all other values.

## Configure

Replace each `your_logic_name_here` in [toggle-tab-by-choice.js](./toggle-tab-by-choice.js) independently. Use internal names from the form designer and column definitions.

- Set `choiceColumn` to a single Choice or Status Reason column. Keep this input available outside the target tab.
- Set `tab` to the tab to show or hide.
- Add the integer values that should show the tab to `visibleValues`. An empty list disables the handler.

## Register

Add this JavaScript web resource to the form. Register `toggleTabByChoice` on form **OnLoad** and **OnChange** of `choiceColumn`. Enable **Pass execution context as first parameter** on every registration. Publish the form and web resource together.

The handler returns `true` when it applies the rule. Missing components or incomplete configuration return `false` without changing the form. No other scripts are required.

## Verify in a test form

1. Select each listed value and verify the tab appears.
2. Choose an unlisted value or clear the column. The tab should disappear.
3. Save and reload to verify the selected state.
