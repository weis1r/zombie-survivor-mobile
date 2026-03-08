const http = require("http");
const fs = require("fs");
const path = require("path");

const host = "0.0.0.0";
const port = Number(process.env.PORT || 8080);
const rootDir = __dirname;

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".ico": "image/x-icon"
};

function safePath(requestPath) {
  const pathname = decodeURIComponent(requestPath.split("?")[0]);
  const normalized = path.normalize(pathname).replace(/^(\.\.[/\\])+/, "");
  const resolved = path.join(rootDir, normalized === "/" ? "index.html" : normalized);
  if (!resolved.startsWith(rootDir)) {
    return null;
  }
  return resolved;
}

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  response.end(JSON.stringify(payload));
}

const server = http.createServer((request, response) => {
  if (request.url === "/api/health") {
    sendJson(response, 200, { ok: true, service: "zombie-survivor-mobile" });
    return;
  }

  const filePath = safePath(request.url || "/");
  if (!filePath) {
    sendJson(response, 403, { ok: false, error: "forbidden" });
    return;
  }

  fs.stat(filePath, (statError, stats) => {
    if (statError) {
      sendJson(response, 404, { ok: false, error: "not_found" });
      return;
    }

    const finalPath = stats.isDirectory() ? path.join(filePath, "index.html") : filePath;
    const ext = path.extname(finalPath).toLowerCase();
    const contentType = mimeTypes[ext] || "application/octet-stream";

    fs.readFile(finalPath, (readError, data) => {
      if (readError) {
        sendJson(response, 500, { ok: false, error: "read_failed" });
        return;
      }

      response.writeHead(200, {
        "Content-Type": contentType,
        "Cache-Control": ext === ".html" ? "no-cache" : "public, max-age=3600"
      });
      response.end(data);
    });
  });
});

server.listen(port, host, () => {
  console.log(`Zombie Survivor server running at http://${host}:${port}`);
});
