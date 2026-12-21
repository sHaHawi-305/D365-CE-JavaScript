# Switch between a lookup and a related section

Use a choice and a lookup to decide whether to display a lookup control, a related section or neither.

## Configure

Replace each `your_logic_name_here` in [switch-lookup-and-section.js](./switch-lookup-and-section.js) independently. Use internal names from the form designer and column definitions.

- Set `choiceColumn` to a single Choice or Status Reason column and add eligible integer values to `eligibleValues`.
- Set `lookupColumn` and `lookupControl` separately. The control should be outside the related section.
- Set `tab` and `section` to the area containing related rows. Ensure an empty lookup can be populated elsewhere because its control will be hidden.

## Register

Add this JavaScript web resource to the form. Register `switchLookupAndSection` on form **OnLoad** and **OnChange** of both `choiceColumn` and `lookupColumn`. Enable **Pass execution context as first parameter** on every registration. Publish the form and web resource together.

The handler returns `true` when it applies the rule. Missing components or incomplete configuration return `false` without changing the form. No other scripts are required.

## Verify in a test form

| Choice | Lookup | Visible area |
| --- | --- | --- |
| Eligible | Empty | Related section |
| Eligible | Populated | Lookup control |
| Other or empty | Either | Neither |

Check every row after changing either column. Stored lookup data should remain intact.
