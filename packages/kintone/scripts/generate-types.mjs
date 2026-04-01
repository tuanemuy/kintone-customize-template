import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "yaml";

const __dirname = dirname(fileURLToPath(import.meta.url));
const kintoneRoot = resolve(__dirname, "..");
const repoRoot = resolve(kintoneRoot, "../..");

const migrator = parse(
  readFileSync(resolve(kintoneRoot, "kintone-migrator.yaml"), "utf-8"),
);
const config = JSON.parse(
  readFileSync(resolve(kintoneRoot, "type-gen.config.json"), "utf-8"),
);

const domain = process.env.KINTONE_DOMAIN;
const username = process.env.KINTONE_USERNAME;
const password = process.env.KINTONE_PASSWORD;

if (!domain || !username || !password) {
  console.error(
    "Required env vars: KINTONE_DOMAIN, KINTONE_USERNAME, KINTONE_PASSWORD",
  );
  console.error("Set them in .env at the repo root.");
  process.exit(1);
}

const baseUrl = `https://${domain}`;

const target = process.argv[2];

if (target && !(target in config)) {
  console.error(`Unknown app: "${target}"`);
  console.error(`Available apps: ${Object.keys(config).join(", ")}`);
  process.exit(1);
}

const mappings = target ? { [target]: config[target] } : config;

for (const [workspace, kintoneAppName] of Object.entries(mappings)) {
  const app = migrator.apps[kintoneAppName];
  if (!app) {
    console.error(
      `Kintone app "${kintoneAppName}" not found in kintone-migrator.yaml`,
    );
    continue;
  }

  const outputDir = resolve(repoRoot, `apps/${workspace}/src`);
  if (!existsSync(outputDir)) {
    console.error(`Workspace app directory not found: apps/${workspace}/src`);
    continue;
  }

  const output = resolve(outputDir, "fields.d.ts");
  mkdirSync(dirname(output), { recursive: true });

  console.log(
    `Generating types: ${kintoneAppName} (appId: ${app.appId}) → apps/${workspace}/src/fields.d.ts`,
  );

  execFileSync(
    "npx",
    [
      "@kintone/dts-gen",
      "--base-url",
      baseUrl,
      "-u",
      username,
      "-p",
      password,
      "--app-id",
      app.appId,
      "-o",
      output,
    ],
    { stdio: "inherit", cwd: kintoneRoot },
  );
}
