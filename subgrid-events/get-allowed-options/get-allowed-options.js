/**
 * Resolve a numeric source value to a fresh list of dependent choices.
 * @param {number|null} value Current Choice value.
 * @param {Map<number, number[]>} rules Source values mapped to allowed targets.
 * @returns {number[]} Distinct valid targets in the supplied order.
 */
function getAllowedOptions(value, rules) {
    if (!Number.isInteger(value) || !(rules instanceof Map)) return [];
    const options = rules.get(value);
    if (!Array.isArray(options) || !options.every(Number.isInteger)) return [];
    return [...new Set(options)];
}
