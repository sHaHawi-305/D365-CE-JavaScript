# Dynamics 365 CE JavaScript

Standalone JavaScript examples for Dynamics 365 Customer Engagement and Power Apps model-driven apps. Choose a form event, a column rule, a subgrid behavior or a command. Open the linked folder for configuration, registration and test cases.

[Form events](#form-events) | [Field events](#field-events) | [Subgrid events](#subgrid-events) | [Custom ribbon buttons](#custom-ribbon-buttons)

## Getting started

1. Open one example and read its README. Each folder contains one source file. Functions do not depend on other folders.
2. Make a private copy. Replace each `your_logic_name_here` **in the configuration** separately. Leave placeholder comparisons in validation guards intact. Set the required choice values and any flags in that file.
3. For form event handlers, pass the execution context. For command bar actions, use the parameters shown in the example. Call helpers from your own script with the documented arguments.
4. Publish in a development environment first. Test missing values, cancellation, read-only records and save failures before deploying to users.

**Dialogs** · Each HTML example contains both the page and the host script. Its README explains how to publish the two runtime web resources from the same file.

**External services** · The flow example uses `your_flow_api`. Point it to an authenticated gateway and keep signed trigger URLs out of browser code. The QR example accepts a local encoder so the record URL stays inside your app.

## Form events

Control tabs, manage record state and respond to form saves.

| Example | Source |
| --- | --- |
| [Sync tabs with the active process stage](form-events/sync-stage-tabs/) | [JavaScript](form-events/sync-stage-tabs/sync-stage-tabs.js) |
| [Set tab visibility](form-events/set-tab-visibility/) | [JavaScript](form-events/set-tab-visibility/set-tab-visibility.js) |
| [Show configured tabs](form-events/show-configured-tabs/) | [JavaScript](form-events/show-configured-tabs/show-configured-tabs.js) |
| [Make fields optional on Quick Create](form-events/relax-create-requirements/) | [JavaScript](form-events/relax-create-requirements/relax-create-requirements.js) |
| [Guard a pending resume](form-events/guard-pending-resume/) | [JavaScript](form-events/guard-pending-resume/guard-pending-resume.js) |
| [Lock populated fields in a selected state](form-events/lock-populated-fields/) | [JavaScript](form-events/lock-populated-fields/lock-populated-fields.js) |
| [Save a locally generated record QR image](form-events/save-record-qr-image/) | [JavaScript](form-events/save-record-qr-image/save-record-qr-image.js) |
| [Show a form validation banner](form-events/show-form-banner/) | [JavaScript](form-events/show-form-banner/show-form-banner.js) |
| [Show a global notification](form-events/show-global-notification/) | [JavaScript](form-events/show-global-notification/show-global-notification.js) |

## Field events

Validate input, update related controls and handle status changes.

| Example | Source |
| --- | --- |
| [Require a field based on a choice](field-events/require-field-by-choice/) | [JavaScript](field-events/require-field-by-choice/require-field-by-choice.js) |
| [Lock controls for selected choice values](field-events/lock-fields-by-choice/) | [JavaScript](field-events/lock-fields-by-choice/lock-fields-by-choice.js) |
| [Switch between two fields and a section](field-events/switch-fields-and-section/) | [JavaScript](field-events/switch-fields-and-section/switch-fields-and-section.js) |
| [Switch between a lookup and a related section](field-events/switch-lookup-and-section/) | [JavaScript](field-events/switch-lookup-and-section/switch-lookup-and-section.js) |
| [Switch between section groups](field-events/switch-section-groups/) | [JavaScript](field-events/switch-section-groups/switch-section-groups.js) |
| [Toggle a section with a Yes/No column](field-events/toggle-section-by-flag/) | [JavaScript](field-events/toggle-section-by-flag/toggle-section-by-flag.js) |
| [Toggle two sections together](field-events/toggle-sections-by-choice/) | [JavaScript](field-events/toggle-sections-by-choice/toggle-sections-by-choice.js) |
| [Toggle a tab by choice](field-events/toggle-tab-by-choice/) | [JavaScript](field-events/toggle-tab-by-choice/toggle-tab-by-choice.js) |
| [Filter dependent choice options](field-events/filter-choice-options/) | [JavaScript](field-events/filter-choice-options/filter-choice-options.js) |
| [Capture status](field-events/capture-status/) | [JavaScript](field-events/capture-status/capture-status.js) |
| [Restore status](field-events/restore-status/) | [JavaScript](field-events/restore-status/restore-status.js) |
| [Lock controls by status](field-events/lock-controls-by-status/) | [JavaScript](field-events/lock-controls-by-status/lock-controls-by-status.js) |
| [Toggle status controls](field-events/toggle-status-controls/) | [JavaScript](field-events/toggle-status-controls/toggle-status-controls.js) |
| [Confirm a status change](field-events/confirm-status-change/) | [HTML + JS](field-events/confirm-status-change/confirm-status-change.html) |
| [Focus a field after an alert](field-events/alert-and-focus/) | [JavaScript](field-events/alert-and-focus/alert-and-focus.js) |
| [Clear one validation rule’s errors](field-events/clear-validation-errors/) | [JavaScript](field-events/clear-validation-errors/clear-validation-errors.js) |
| [Read a form value](field-events/get-field-value/) | [JavaScript](field-events/get-field-value/get-field-value.js) |
| [Detect a populated field](field-events/has-field-value/) | [JavaScript](field-events/has-field-value/has-field-value.js) |
| [Lock or unlock field controls](field-events/set-field-lock/) | [JavaScript](field-events/set-field-lock/set-field-lock.js) |
| [Set the requirement level of one field](field-events/set-field-requirement/) | [JavaScript](field-events/set-field-requirement/set-field-requirement.js) |
| [Show errors on multiple controls](field-events/show-field-errors/) | [JavaScript](field-events/show-field-errors/show-field-errors.js) |
| [Validate a date range on change and save](field-events/validate-date-fields/) | [JavaScript](field-events/validate-date-fields/validate-date-fields.js) |
| [Check date order](field-events/validate-date-range/) | [JavaScript](field-events/validate-date-range/validate-date-range.js) |
| [Validate a numeric text field on change and save](field-events/validate-digit-field/) | [JavaScript](field-events/validate-digit-field/validate-digit-field.js) |
| [Validate a digit string](field-events/validate-digits/) | [JavaScript](field-events/validate-digits/validate-digits.js) |

## Subgrid events

Control grid visibility and validate choices in editable rows.

| Example | Source |
| --- | --- |
| [Switch between two subgrids](subgrid-events/show-subgrid/) | [JavaScript](subgrid-events/show-subgrid/show-subgrid.js) |
| [Validate a choice on an editable grid](subgrid-events/validate-grid-choice/) | [JavaScript](subgrid-events/validate-grid-choice/validate-grid-choice.js) |
| [Resolve allowed choices](subgrid-events/get-allowed-options/) | [JavaScript](subgrid-events/get-allowed-options/get-allowed-options.js) |
| [Look up a choice label](subgrid-events/get-option-label/) | [JavaScript](subgrid-events/get-option-label/get-option-label.js) |

## Custom ribbon buttons

Check command availability, confirm changes and process records.

| Example | Source |
| --- | --- |
| [Check a command by role and optional state](custom-ribbon-buttons/can-run-command/) | [JavaScript](custom-ribbon-buttons/can-run-command/can-run-command.js) |
| [Set a choice and save the form](custom-ribbon-buttons/set-choice-and-save/) | [JavaScript](custom-ribbon-buttons/set-choice-and-save/set-choice-and-save.js) |
| [Confirm a command](custom-ribbon-buttons/confirm-command/) | [JavaScript](custom-ribbon-buttons/confirm-command/confirm-command.js) |
| [Run an automation for a saved record](custom-ribbon-buttons/run-record-automation/) | [JavaScript](custom-ribbon-buttons/run-record-automation/run-record-automation.js) |
| [Update selected rows and display the results](custom-ribbon-buttons/update-selected-rows/) | [HTML + JS](custom-ribbon-buttons/update-selected-rows/update-selected-rows.html) |
| [Enable a start action for a selection](custom-ribbon-buttons/can-start-selection/) | [JavaScript](custom-ribbon-buttons/can-start-selection/can-start-selection.js) |
| [Enable a completion action for a single row](custom-ribbon-buttons/can-complete-selection/) | [JavaScript](custom-ribbon-buttons/can-complete-selection/can-complete-selection.js) |
| [Start or complete a row with a confirmation](custom-ribbon-buttons/update-stage-flags/) | [JavaScript](custom-ribbon-buttons/update-stage-flags/update-stage-flags.js) |

## Deployment notes

These examples run in the model-driven app client. A hidden control or a disabled command cannot enforce permissions. Enforce access and data integrity in Dataverse. Some commands save all pending form edits or update selected records immediately. Read the example before attaching it to a form or command.
