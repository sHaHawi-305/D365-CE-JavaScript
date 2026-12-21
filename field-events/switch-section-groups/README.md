# Switch between section groups

Display two sections together or a single alternate section according to a Choice column.

## Configure

Replace each `your_logic_name_here` in [switch-section-groups.js](./switch-section-groups.js) independently. Use internal names from the form designer and column definitions.

- Set `choiceColumn` to the controlling single Choice column.
- Set `tab` to the tab containing all three distinct sections. Map `firstSection` and `secondSection` to the pair and `alternateSection` to the remaining section.
- Set `pairValue` and `alternateValue` to two different integer option values.

## Register

Add this JavaScript web resource to the form. Register `switchSectionGroups` on form **OnLoad** and **OnChange** of `choiceColumn`. Enable **Pass execution context as first parameter** on every registration. Publish the form and web resource together.

The handler returns `true` when it applies the rule. Missing components or incomplete configuration return `false` without changing the form. No other scripts are required.

## Verify in a test form

1. Pick the first option. Both paired sections should appear and the alternate should disappear.
2. Pick the alternate option and verify the opposite layout.
3. Clear the choice or select a different option. The layout and stored values should remain unchanged.
