import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { fetchEvolutionContacts, fetchEvolutionPicture, fetchEvolutionChats, fetchEvolutionMessages, fetchEvolutionMedia, transcribeEvolutionAudio, proxyPhoto, EvoError } from "./lib/evolution-contacts.js";

const root = path.dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT || 5174);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".svg": "image/svg+xml",
};

function send(res, status, body, headers = {}) {
  res.writeHead(status, headers);
  res.end(body);
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (c) => chunks.push(c));
    req.on("end", () => {
      const raw = Buffer.concat(chunks).toString("utf8");
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error("JSON inválido"));
      }
    });
    req.on("error", reject);
  });
}

function safeFile(urlPath) {
  const clean = decodeURIComponent((urlPath || "/").split("?")[0]);
  const rel = clean === "/" ? "index.html" : clean.replace(/^\/+/, "");
  const abs = path.normalize(path.join(root, rel));
  if (!abs.startsWith(root)) return null;
  return abs;
}

async function handleJson(req, res, run) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "content-type");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  if (req.method === "OPTIONS") return send(res, 204, "");
  if (req.method !== "POST") {
    return send(res, 405, JSON.stringify({ error: "Use POST." }), { "Content-Type": "application/json" });
  }
  try {
    const result = await run(await readJson(req));
    send(res, 200, JSON.stringify(result), { "Content-Type": "application/json; charset=utf-8" });
  } catch (err) {
    const status = err instanceof EvoError ? err.status : err.message === "JSON inválido" ? 400 : 500;
    send(res, status, JSON.stringify({
      error: err.message || "Falha na Evolution.",
      detail: err.detail || "",
    }), { "Content-Type": "application/json; charset=utf-8" });
  }
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || "/", `http://127.0.0.1:${port}`);
  if (url.pathname === "/api/contacts") return handleJson(req, res, fetchEvolutionContacts);
  if (url.pathname === "/api/picture") return handleJson(req, res, fetchEvolutionPicture);
  if (url.pathname === "/api/chats") return handleJson(req, res, fetchEvolutionChats);
  if (url.pathname === "/api/messages") return handleJson(req, res, fetchEvolutionMessages);
  if (url.pathname === "/api/media") return handleJson(req, res, fetchEvolutionMedia);
  if (url.pathname === "/api/transcribe") return handleJson(req, res, transcribeEvolutionAudio);
  if (url.pathname === "/api/photo") {
    try {
      const { type, buf } = await proxyPhoto(url.searchParams.get("src") || "");
      res.writeHead(200, {
        "Content-Type": type,
        "Cache-Control": "public, max-age=86400",
      });
      return res.end(buf);
    } catch (err) {
      const status = err instanceof EvoError ? err.status : 502;
      res.writeHead(status, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end(err.message || "Foto indisponível");
    }
  }

  const file = safeFile(url.pathname);
  if (!file) return send(res, 403, "Forbidden");
  fs.readFile(file, (err, data) => {
    if (err) {
      if (url.pathname !== "/" && !path.extname(url.pathname)) {
        return fs.readFile(path.join(root, "index.html"), (e2, html) => {
          if (e2) return send(res, 404, "Not found");
          send(res, 200, html, { "Content-Type": MIME[".html"] });
        });
      }
      return send(res, 404, "Not found");
    }
    const type = MIME[path.extname(file).toLowerCase()] || "application/octet-stream";
    send(res, 200, data, { "Content-Type": type });
  });
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Studio de Cássio em http://127.0.0.1:${port}`);
});
