import { readFile, mkdir, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { build } from "vite";

const projectId = "appgprj_6a57cdfbce3c8191a73bf79bf78d6f2d";
const clientDir = "dist/client";

await rm("dist", { recursive: true, force: true });
await build({
  build: {
    outDir: clientDir,
    emptyOutDir: true,
  },
});

let html = await readFile(join(clientDir, "index.html"), "utf8");

html = await inlineStyles(html);
html = await inlineScripts(html);

const favicon = await readFile("favicon.svg", "utf8");
const hosting = `{
  "project_id": "${projectId}"
}
`;

const server = `const html = ${JSON.stringify(html)};
const favicon = ${JSON.stringify(favicon)};

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/favicon.svg") {
      return new Response(favicon, {
        headers: {
          "content-type": "image/svg+xml; charset=utf-8",
          "cache-control": "public, max-age=3600"
        }
      });
    }

    return new Response(html, {
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "public, max-age=60"
      }
    });
  }
};
`;

await mkdir("dist/server", { recursive: true });
await mkdir("dist/.openai", { recursive: true });
await writeFile("dist/server/index.js", server);
await writeFile("dist/.openai/hosting.json", hosting);
await writeFile("dist/index.html", html);
await writeFile("dist/favicon.svg", favicon);

async function inlineStyles(source) {
  let output = source;
  const styleLinks = [...source.matchAll(/<link rel="stylesheet" crossorigin href="([^"]+)">/g)];
  for (const match of styleLinks) {
    const href = match[1].replace(/^\//, "");
    const css = await readFile(join(clientDir, href), "utf8");
    output = output.replace(match[0], `<style>${css}</style>`);
  }
  return output;
}

async function inlineScripts(source) {
  let output = source;
  const scriptTags = [...source.matchAll(/<script type="module" crossorigin src="([^"]+)"><\/script>/g)];
  for (const match of scriptTags) {
    const src = match[1].replace(/^\//, "");
    const js = await readFile(join(clientDir, src), "utf8");
    output = output.replace(match[0], `<script type="module">${js}</script>`);
  }
  return output;
}
