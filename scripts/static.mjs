// Runs after `next build`. No page needs JavaScript, so this drops React and Next's runtime from out/
// and puts the small stylesheet inside each page. Fails the build if a script is left behind.
import { readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const files = readdirSync("out", { recursive: true }).map((f) => join("out", f)).filter((f) => statSync(f).isFile());
const KEEP = /type="(application\/ld\+json|speculationrules)"/;

for (const file of files.filter((f) => f.endsWith(".html"))) {
  const html = readFileSync(file, "utf8")
    .replace(/<script\b([^>]*)>[\s\S]*?<\/script>/g, (tag, attrs) => (KEEP.test(attrs) ? tag : ""))
    .replace(/<link\b[^>]*\bas="script"[^>]*>/g, "")
    .replace(/<link\b[^>]*rel="stylesheet"[^>]*>/g, (tag) => {
      const path = tag.match(/href="([^"?]+)/)[1];
      const css = readFileSync(join("out", path), "utf8");
      return `<style>${css.replace(/url\((["']?)\.\.\/media\//g, "url($1/_next/static/media/")}</style>`;
    });
  if (/<script[^>]*\ssrc=/.test(html) || !html.includes("<style>")) throw new Error(`Not static: ${file}`);
  writeFileSync(file, html);
}
for (const file of files) {
  const unused = file.startsWith(join("out", "_next")) && !file.endsWith(".woff2");
  if (unused || (file.endsWith(".txt") && !/(robots|security)\.txt$/.test(file))) rmSync(file);
}
