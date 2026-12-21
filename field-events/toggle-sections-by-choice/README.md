# Toggle two sections together

Show a pair of sections when one choice matches and hide both otherwise.

## Configure

Replace each `your_logic_name_here` in [toggle-sections-by-choice.js](./toggle-sections-by-choice.js) independently. Use internal names from the form designer and column definitions.

- Set `choiceColumn` to the controlling single Choice column. Set `visibleValue` to the integer option that reveals the pair.
- Set `tab` to the shared parent tab. Set `firstSection` and `secondSection` to two distinct sections.

## Register

Add this JavaScript web resource to the form. Register `toggleSectionsByChoice` on form **OnLoad** and **OnChange** of `choiceColumn`. Enable **Pass execution context as first parameter** on every registration. Publish the form and web resource together.

The handler returns `true` when it applies the rule. Missing components or incomplete configuration return `false` without changing the form. No other scripts are required.

## Verify in a test form

1. Select the matching choice and confirm both sections appear.
2. Select another choice or clear the input and confirm both disappear.
3. Check that neither section loses existing data when hidden.
