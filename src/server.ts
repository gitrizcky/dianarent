import { join, normalize } from "node:path";

const root = import.meta.dir.replace(/\/src$/, "");
const publicDir = join(root, "public");
const port = Number(Bun.env.PORT ?? 3000);

const contentTypes: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon"
};

function extension(pathname: string) {
  const dot = pathname.lastIndexOf(".");
  return dot >= 0 ? pathname.slice(dot) : "";
}

function publicPath(pathname: string) {
  const cleanPath = normalize(decodeURIComponent(pathname)).replace(/^(\.\.(\/|\\|$))+/, "");
  return join(publicDir, cleanPath === "/" ? "index.html" : cleanPath);
}

const server = Bun.serve({
  port,
  async fetch(request) {
    const url = new URL(request.url);
    let filePath = publicPath(url.pathname);
    let file = Bun.file(filePath);

    if (!(await file.exists())) {
      filePath = join(publicDir, "index.html");
      file = Bun.file(filePath);
    }

    const headers = new Headers();
    headers.set("Cache-Control", "no-store");
    headers.set("Content-Type", contentTypes[extension(filePath)] ?? "application/octet-stream");

    return new Response(file, { headers });
  }
});

console.log(`DianaRent running at http://localhost:${server.port}`);
