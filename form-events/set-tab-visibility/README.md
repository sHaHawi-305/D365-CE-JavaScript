# Set tab visibility

Change one tab on a model-driven form. Returns `true` when the tab was found and updated, or `false` when the tab or configuration is missing.

## Configuration

Set `tabName` to the tab name in the form designer. Set `visible` to a Boolean, or pass both arguments from a caller.

## Registration

Add `set-tab-visibility.js` to a form library. Register `setTabVisibility` on **OnLoad** with execution context, or call `setTabVisibility(executionContext, tabName, visible)` from a form script.

## Verify

Check both visibility states. Try an absent tab and verify the function returns `false` without affecting other tabs.
