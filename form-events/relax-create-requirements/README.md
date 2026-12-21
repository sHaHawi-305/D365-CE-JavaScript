# Make fields optional on Quick Create

Reduce the client-side requirement level for selected fields when a Quick Create form opens. Missing columns are skipped.

[JavaScript source](./relax-create-requirements.js)

## Usage

Register `relaxCreateRequirements` on **OnLoad** of the intended Quick Create form only. Pass execution context as the first parameter. Both main create and Quick Create forms use create type 1, so registration determines where this runs.

## Configuration

Replace the entries in `columns` with your target logical names. Choose `none` for optional fields or `recommended` for a visual prompt. Preserve the guard below the configuration.

## Check the behavior

Check a Quick Create form, a main Create form and an existing row. Only the intended form should change. Server-side required fields may still prevent a save.
