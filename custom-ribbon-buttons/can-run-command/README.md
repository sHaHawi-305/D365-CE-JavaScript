# Check a command by role and optional state

Enable a command for members of a configured security role. Optionally require the current record to have a specific state. This check controls the interface only. Enforce authorization and state transitions on the server.

## Configuration

Set `roleName` to the exact role name. Comparison ignores case and surrounding spaces. To add a record check, enable `checkState` and set `stateColumn` and the integer `allowedValue`. Use the values from your own environment.

## Registration

Use `canRunCommand` in `can-run-command.js` as a JavaScript enable rule. Pass `PrimaryControl` for a form command. On a grid use role-only mode. Missing role information or an unavailable required column disables the command.

## Verify

Try a matching role, an unrelated role and a missing roles collection. With `checkState` enabled, try matching, nonmatching and empty states.
