/**
 * Display an app notification, optionally removing it after a delay.
 * @param {string} message Plain text to display.
 * @param {number} level 1 success, 2 error, 3 warning or 4 information.
 * @param {number} [autoCloseMs=0] Delay in milliseconds. Zero keeps the banner open.
 * @returns {Promise<string|null>} Notification identifier, or null if unavailable.
 */
async function showGlobalNotification(message, level, autoCloseMs) {
    "use strict";
    if (autoCloseMs === undefined) autoCloseMs = 0;
    if (typeof message !== "string" || !message.trim() || ![1, 2, 3, 4].includes(level)) return null;
    if (!Number.isSafeInteger(autoCloseMs) || autoCloseMs < 0 || autoCloseMs > 2147483647) return null;

    try {
        const id = await Xrm.App.addGlobalNotification({
            type: 2,
            level,
            message,
            showCloseButton: true
        });
        if (id && autoCloseMs > 0) {
            setTimeout(async () => {
                try {
                    await Xrm.App.clearGlobalNotification(id);
                } catch {
                    // Users can dismiss the banner before the timer finishes.
                }
            }, autoCloseMs);
        }
        return id || null;
    } catch {
        return null;
    }
}
