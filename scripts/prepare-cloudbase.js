const fs = require("fs");
const path = require("path");

const rootDir = path.resolve(__dirname, "..");
const outputDir = path.join(rootDir, "cloudbase-dist");
const includePaths = ["index.html", "styles.css", "game.js", "cloud-config.js", "assets"];

function ensureCleanDir(dirPath) {
  fs.rmSync(dirPath, { recursive: true, force: true });
  fs.mkdirSync(dirPath, { recursive: true });
}

function copyRecursive(sourcePath, targetPath) {
  const stats = fs.statSync(sourcePath);

  if (stats.isDirectory()) {
    fs.mkdirSync(targetPath, { recursive: true });
    for (const entry of fs.readdirSync(sourcePath)) {
      copyRecursive(path.join(sourcePath, entry), path.join(targetPath, entry));
    }
    return;
  }

  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  fs.copyFileSync(sourcePath, targetPath);
}

function main() {
  ensureCleanDir(outputDir);

  for (const relativePath of includePaths) {
    const sourcePath = path.join(rootDir, relativePath);
    const targetPath = path.join(outputDir, relativePath);

    if (!fs.existsSync(sourcePath)) {
      throw new Error(`Missing required path: ${relativePath}`);
    }

    copyRecursive(sourcePath, targetPath);
  }

  const meta = {
    createdAt: new Date().toISOString(),
    source: "zombie-survivor-mobile",
    included: includePaths,
    uploadTarget: "Tencent Cloud CloudBase Hosting"
  };

  fs.writeFileSync(
    path.join(outputDir, "deploy-meta.json"),
    `${JSON.stringify(meta, null, 2)}\n`,
    "utf8"
  );

  console.log(`CloudBase upload bundle ready: ${outputDir}`);
  console.log("Upload this directory to CloudBase Hosting.");
}

main();
