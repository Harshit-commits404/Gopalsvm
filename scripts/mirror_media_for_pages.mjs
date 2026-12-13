import fs from "node:fs";
import path from "node:path";

const distDir = path.resolve("dist");
const basePath = "/Gopalsvm";
const prefix = "http://www.gopalsvm.org/wp-content/";

const filesToPatch = [path.join(distDir, "index.html")];
const assetsDir = path.join(distDir, "assets");
if (fs.existsSync(assetsDir)) {
  for (const f of fs.readdirSync(assetsDir)) {
    if (f.endsWith(".js") || f.endsWith(".css")) {
      filesToPatch.push(path.join(assetsDir, f));
    }
  }
}

const urlSet = new Set();
const imgRegex = /http:\/\/www\.gopalsvm\.org\/wp-content\/[^\s"'`)]+?\.(?:jpg|jpeg|png|gif|webp)/gi;

for (const file of filesToPatch) {
  const txt = fs.readFileSync(file, "utf8");
  for (const m of txt.matchAll(imgRegex)) {
    urlSet.add(m[0]);
  }
}

const urls = [...urlSet];
console.log(`Found ${urls.length} gopalsvm.org image URLs in dist.`);

const succeeded = new Set();
let cursor = 0;
const CONCURRENCY = 12;

async function worker() {
  while (cursor < urls.length) {
    const url = urls[cursor++];
    const relPath = url.slice(prefix.length);
    const outPath = path.join(distDir, "wp-content", ...relPath.split("/"));
    try {
      const controller = new AbortController();
      const t = setTimeout(() => controller.abort(), 12000);
      const res = await fetch(url, { signal: controller.signal });
      clearTimeout(t);
      if (!res.ok) continue;
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 100) continue;
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, buf);
      succeeded.add(url);
    } catch {
      // Leave failed URL unchanged
    }
  }
}

await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));
console.log(`Mirrored ${succeeded.size}/${urls.length} images into dist/wp-content.`);

for (const file of filesToPatch) {
  let txt = fs.readFileSync(file, "utf8");
  txt = txt.replace(imgRegex, (match) => {
    if (!succeeded.has(match)) return match;
    return `${basePath}/wp-content/${match.slice(prefix.length)}`;
  });
  fs.writeFileSync(file, txt, "utf8");
}
