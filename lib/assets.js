import fs from "node:fs";
import path from "node:path";

// Devolve o caminho público se o arquivo existir em /public, senão null
export function publicAsset(relativePath) {
    const file = path.join(process.cwd(), "public", relativePath);
    return fs.existsSync(file) ? `/${relativePath}` : null;
}