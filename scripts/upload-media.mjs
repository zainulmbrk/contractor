import { put } from "@vercel/blob";
import fs from "node:fs";
import path from "node:path";

const token = process.env.BLOB_READ_WRITE_TOKEN;
if (!token) {
  console.error("BLOB_READ_WRITE_TOKEN belum diisi");
  process.exit(1);
}

const types = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".avif": "image/avif",
};

for (const name of fs.readdirSync("media")) {
  const file = path.join("media", name);
  if (!fs.statSync(file).isFile()) continue;
  const blob = await put(name, fs.readFileSync(file), {
    access: "public",
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: types[path.extname(name).toLowerCase()],
    token,
  });
  console.log("OK", name, "->", blob.url);
}
