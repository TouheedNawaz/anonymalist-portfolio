/**
 * Serve an original PDF's exact bytes from its base64 data module.
 * `?download=1` forces an attachment download with a clean filename;
 * without it the PDF renders inline (reader iframe / new tab).
 * See lib/pdf/paper-data.ts for why the bytes live in a module.
 */
export function pdfResponse(
  request: Request,
  base64: string,
  filename: string,
): Response {
  const bytes = Buffer.from(base64, "base64");
  const download = new URL(request.url).searchParams.has("download");
  return new Response(new Uint8Array(bytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Length": String(bytes.length),
      "Content-Disposition": `${download ? "attachment" : "inline"}; filename="${filename}"`,
      "Cache-Control": "public, max-age=86400",
    },
  });
}
