# Switch between two fields and a section

Switch between two controls and a section based on a single choice.

## Configure

Replace each `your_logic_name_here` in [switch-fields-and-section.js](./switch-fields-and-section.js) independently. Use internal names from the form designer and column definitions.

- Set `choiceColumn` to a single Choice column. Set `fieldsValue` and `sectionValue` to two different integer option values.
- Set `tab` and `section` to the alternate area. Place the two controls outside it.
- Map `firstControl` and `secondControl` to separate controls. Map `firstColumn` and `secondColumn` to their respective underlying columns.
- Keep `clearHiddenValues` false to retain data. Set it to true only when switching to the section should clear **both** values, including on load. The change is persisted on the next save.

## Register

Add this JavaScript web resource to the form. Register `switchFieldsAndSection` on form **OnLoad** and **OnChange** of `choiceColumn`. Enable **Pass execution context as first parameter** on every registration. Publish the form and web resource together.

The handler returns `true` when it applies the rule. Missing components or incomplete configuration return `false` without changing the form. No other scripts are required.

## Verify in a test form

1. Select the fields option. Both controls appear and the section disappears.
2. Select the section option. Check that the controls disappear, the section appears and values follow the configured clearing policy.
3. Clear the choice. The current layout should stay unchanged.
