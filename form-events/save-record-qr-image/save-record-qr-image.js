/**
 * Encode a model-driven record link locally and update its image column.
 * @param {object} formContext Form of an existing record.
 * @param {(text: string) => string | Promise<string>} encodePng Local encoder returning a PNG data URI.
 * @returns {Promise<boolean>} True after the image is saved.
 */
async function saveRecordQrImage(formContext, encodePng) {
    const table = "your_logic_name_here";
    const imageColumn = "your_logic_name_here";
    if ([table, imageColumn].some(name => !name || name === "your_logic_name_here") ||
        typeof encodePng !== "function") return false;
    const entity = formContext.data.entity;
    const id = entity.getId()?.replace(/[{}]/g, "");
    if (!id || entity.getEntityName() !== table) return false;

    const context = Xrm.Utility.getGlobalContext();
    const app = await context.getCurrentAppProperties();
    if (!app?.appId) return false;
    const link = new URL("/main.aspx", context.getClientUrl());
    link.searchParams.set("appid", app.appId);
    link.searchParams.set("pagetype", "entityrecord");
    link.searchParams.set("etn", table);
    link.searchParams.set("id", id);

    const uri = await encodePng(link.toString());
    const match = typeof uri === "string" && /^data:image\/png;base64,([A-Za-z0-9+/]+={0,2})$/.exec(uri);
    if (!match || match[1].length % 4 !== 0) throw new TypeError("Expected a base64 PNG data URI.");
    await Xrm.WebApi.updateRecord(table, id, { [imageColumn]: match[1] });
    return true;
}
