/**
 * Check a pair of date values without reading or changing a form.
 * @param {Date | null} start Earlier date or null.
 * @param {Date | null} end Later date or null.
 * @returns {string | null} A validation message or null if no error.
 */
function validateDateRange(start, end) {
    if (start == null || end == null) return null;
    const first = start.getTime?.();
    const last = end.getTime?.();
    if (!Number.isFinite(first) || !Number.isFinite(last)) {
        return "Enter two valid dates.";
    }
    return last > first ? null : "The end must be later than the start.";
}
