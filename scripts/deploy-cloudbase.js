const { spawnSync } = require("child_process");
const path = require("path");

const rootDir = path.resolve(__dirname, "..");
const envId = process.env.CLOUDBASE_ENV_ID || process.env.TCB_ENV_ID || process.env.ENV_ID || "";
const functionName = process.env.CLOUDBASE_FUNCTION_NAME || "zombie-service";
const functionPath = process.env.CLOUDBASE_FUNCTION_PATH || "/zombie-api";
const task = process.argv[2] || "all";

function run(command, args) {
  const result = spawnSync(command, args, {
    cwd: rootDir,
    stdio: "inherit",
    env: process.env
  });

  if (result.status !== 0) {
    process.exit(result.status || 1);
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
  run("npx", [
    "-y",
    "-p",
    "@cloudbase/cli",
    "tcb",
    "fn",
    "deploy",
    functionName,
    "--dir",
    "cloud/functions/zombie-service",
    "--httpFn",
    "--path",
    functionPath,
    "--force",
    "--yes",
    "-e",
    envId
  ]);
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
console.log("Tip: set the same route as your H5 Cloud API base, for example:");
console.log("  https://<your-cloud-service-domain>" + functionPath);
