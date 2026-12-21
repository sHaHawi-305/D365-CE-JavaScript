/**
 * Validate an optional digit string, retaining leading zeros.
 * @param {string | number | null} value Input from a text column.
 * @param {number} length Required number of digits.
 * @param {string} [prefix] Optional initial digits.
 * @returns {string | null} An error message or null when valid.
 */
function validateDigits(value, length, prefix = "") {
    if (!Number.isSafeInteger(length) || length < 1 ||
        typeof prefix !== "string" || !/^\d*$/.test(prefix) || prefix.length > length) {
        throw new TypeError("Choose a positive length and a compatible digit prefix.");
    }

    const digits = String(value ?? "").trim();
    if (!digits) return null;
    if (!/^\d+$/.test(digits)) return "Use digits only.";
    if (digits.length !== length) {
        return `Expected ${length} digits. Received ${digits.length}.`;
    }
    if (!digits.startsWith(prefix)) return `The value must begin with ${prefix}.`;
    return null;
}
