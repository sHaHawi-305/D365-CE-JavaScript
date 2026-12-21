# Show configured tabs

Restore visibility only for tabs managed by the caller. Other tabs retain their existing visibility.

## Configuration

Set `tabNames` to the tab names from the form designer, or pass an array directly. Entries are deduplicated, and missing tabs are skipped.

## Registration

Register `showConfiguredTabs` from `show-configured-tabs.js` with execution context on **OnLoad**, or call `showConfiguredTabs(executionContext, tabNames)` when a process ends.

## Verify

Start with two hidden tabs and list only one. Confirm that the listed tab becomes visible and that the return value is `1`.
