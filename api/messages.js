import { fetchEvolutionMessages, EvoError } from "../lib/evolution-contacts.js";

export const config = { maxDuration: 30 };

function readBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") {
    try {
      return JSON.parse(req.body || "{}");
    } catch {
      return {};
    }
  }
  return {};
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "content-type");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }
  if (req.method !== "POST") {
    res.status(405).json({ error: "Use POST." });
    return;
  }
  try {
    const result = await fetchEvolutionMessages(readBody(req));
    res.status(200).json(result);
  } catch (err) {
    const status = err instanceof EvoError ? err.status : 500;
    res.status(status).json({
      error: err.message || "Falha nas mensagens.",
      detail: err.detail || "",
    });
  }
}
