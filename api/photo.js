import { proxyPhoto, EvoError } from "../lib/evolution-contacts.js";

export const config = { maxDuration: 15 };

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.status(405).end("Use GET");
    return;
  }
  const src = req.query?.src || "";
  try {
    const { type, buf } = await proxyPhoto(src);
    res.setHeader("Content-Type", type);
    res.setHeader("Cache-Control", "public, max-age=86400, stale-while-revalidate=604800");
    res.status(200).send(buf);
  } catch (err) {
    const status = err instanceof EvoError ? err.status : 502;
    res.status(status).end(err.message || "Foto indisponível");
  }
}
