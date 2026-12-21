# Lock populated fields in a selected state

Lock controls that already contain data, while keeping blank fields available for input. False and zero count as populated values.

[JavaScript source](./lock-populated-fields.js)

## Usage

Register `lockPopulatedFields` on form **OnLoad** with execution context. For immediate updates after a successful save, subscribe to the form entity's PostSave event using `form.data.entity.addOnPostSave(lockPopulatedFields)` once during initialization.

## Configuration

Set `stateColumn` to the state column logical name and `matchingState` to its integer choice value. Populate `columns` with the logical names to lock. The handler never unlocks controls owned by other rules.

## Check the behavior

Test an unsaved row, a different state and a failed save. None should lock controls. On a matching row, verify that zero and false lock while whitespace and empty lookups stay untouched.
