const fs = require("fs");
const { spawnSync } = require("child_process");
const path = require("path");

const rootDir = path.resolve(__dirname, "..");
const envId = process.env.CLOUDBASE_ENV_ID || process.env.TCB_ENV_ID || process.env.ENV_ID || "";
const functionName = process.env.CLOUDBASE_FUNCTION_NAME || "zombie-service";
const functionPath = process.env.CLOUDBASE_FUNCTION_PATH || "/zombie-api";
const task = process.argv[2] || "all";
const functionDir = path.join(rootDir, "cloud", "functions", functionName);
const functionBootstrapPath = path.join(functionDir, "scf_bootstrap");

function run(command, args, options = {}) {
  const result = spawnSync(command, args, {
    cwd: options.cwd || rootDir,
    stdio: "inherit",
    env: options.env || process.env
  });

  if (result.status !== 0) {
    process.exit(result.status || 1);
  }
}

function ensureExecutable(filePath) {
  if (!fs.existsSync(filePath)) {
    return;
  }

  const stats = fs.statSync(filePath);
  const mode = stats.mode | 0o111;
  if (mode !== stats.mode) {
    fs.chmodSync(filePath, mode);
  }
}

function ensureEnvId() {
  if (envId) {
    return;
  }

  console.error("Missing CloudBase environment ID.");
  console.error("Usage:");
  console.error("  CLOUDBASE_ENV_ID=<your-env-id> npm run deploy:cloudbase");
  process.exit(1);
}

function prepareHostingBundle() {
  run("node", ["scripts/prepare-cloudbase.js"]);
}

function deployHosting() {
  run("npx", [
    "-y",
    "-p",
    "@cloudbase/cli",
    "tcb",
    "hosting",
    "deploy",
    "./cloudbase-dist",
    "-e",
    envId
  ]);
}

function deployFunctions() {
  ensureExecutable(functionBootstrapPath);

  run("npx", [
    "-y",
    "-p",
    "@cloudbase/cli",
    "tcb",
    "fn",
    "deploy",
    functionName,
    "--dir",
    ".",
    "--httpFn",
    "--path",
    functionPath,
    "--force",
    "--yes",
    "-e",
    envId
  ], { cwd: functionDir });
}

ensureEnvId();

if (task === "hosting") {
  prepareHostingBundle();
  deployHosting();
} else if (task === "functions") {
  deployFunctions();
} else {
  prepareHostingBundle();
  deployFunctions();
  deployHosting();
}

console.log("");
console.log("CloudBase deployment finished.");
console.log(`- env: ${envId}`);
console.log(`- function route: ${functionPath}`);
console.log(`- function dir: ${functionDir}`);
console.log("Tip: if your CloudBase package has HTTP service enabled, H5 API base usually looks like:");
console.log(`  https://${envId}.service.tcloudbase.com${functionPath}`);
