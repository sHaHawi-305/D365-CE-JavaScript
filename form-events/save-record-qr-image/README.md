# Save a locally generated record QR image

Generate a QR image for a saved row and write the PNG to a Dataverse image column. The app ID and organization address come from the running app. The script sends no link to an external QR service.

[JavaScript source](./save-record-qr-image.js)

## Usage

Call the function from a command wrapper with a local QR encoder that accepts text and returns a PNG data URI. For example, with a locally bundled encoder that implements `toDataURL`:

```js
await saveRecordQrImage(primaryControl, text => QRCode.toDataURL(text))
```

The encoder is supplied by the caller. Handle rejected promises in the command wrapper. Treat QR images as sensitive record links.

## Configuration

Set `table` and `imageColumn` to their logical names. Use an image column that supports updates. Choose a trusted offline encoder. The code builds a model-driven web link and stores only the Base64 payload.

## Check the behavior

In a test environment, use a saved row and verify that scanning its image opens the correct record for an authorized user. A new row, wrong table or missing encoder returns false. An invalid data URI raises an error before the update.
