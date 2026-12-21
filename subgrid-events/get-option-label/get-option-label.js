/**
 * Read the display label for a numeric Choice value.
 * @param {number|null} value Choice value to look up.
 * @param {Array<{value:number,text:string}>} options Localized column options.
 * @param {string} [fallback="Unknown"] Text for an unavailable label.
 * @returns {string} Display text.
 */
function getOptionLabel(value, options, fallback = "Unknown") {
    if (!Number.isInteger(value) || !Array.isArray(options)) return fallback;
    const match = options.find(option => option?.value === value);
    return typeof match?.text === "string" && match.text.trim() ? match.text : fallback;
}
