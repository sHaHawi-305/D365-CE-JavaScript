# Toggle a section with a Yes/No column

Show a section only when a Yes/No column is true.

## Configure

Replace each `your_logic_name_here` in [toggle-section-by-flag.js](./toggle-section-by-flag.js) independently. Use internal names from the form designer and column definitions.

- Set `flagColumn` to the Yes/No column.
- Set `tab` and `section` to the parent tab and target section. Place the input outside the section so users can change it again.

## Register

Add this JavaScript web resource to the form. Register `toggleSectionByFlag` on form **OnLoad** and **OnChange** of `flagColumn`. Enable **Pass execution context as first parameter** on every registration. Publish the form and web resource together.

The handler returns `true` when it applies the rule. Missing components or incomplete configuration return `false` without changing the form. No other scripts are required.

## Verify in a test form

1. Set the flag to Yes. Confirm that the section appears.
2. Set it to No or clear it. Confirm the section disappears and retains its field values.
3. Reload each saved state and check that the same visibility is applied.
