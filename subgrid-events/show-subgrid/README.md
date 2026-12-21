# Switch between two subgrids

`showSubgrid(executionContext)` shows the grid associated with a single Choice or a set of Choices. Empty and unrecognized values hide both grids. The first grid wins when a selection matches both groups.

## Configure and register

1. Edit only the `config` object in [show-subgrid.js](show-subgrid.js). Replace each `your_logic_name_here` separately. Use the logical name of the source column and the two distinct **control names** from the form.
2. Populate `firstValues` and `secondValues` with arrays of numeric Choice values. Include zero if it is a valid option.
3. Add the JavaScript web resource to the form. Register `showSubgrid` on form **OnLoad** and the source column's **OnChange**. Pass the execution context to both handlers.

The function returns `false` without changing visibility if configuration or form components are missing. It never modifies the source value. Grid visibility only affects the interface.

## Check in a test form

Select one value from each group separately, then select both and clear the field. Expect the first grid, the second grid, the first grid again, then neither. Confirm a selection outside both lists hides both controls.
