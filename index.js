#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const themeId = process.argv[2];
const storeUrl = process.argv[3];

if (!themeId || !storeUrl) {
  console.log(`
❌ Usage:
shopify-init <theme-id> <store-url>

Example:
shopify-init 161140900058 dalonworld.myshopify.com
`);
  process.exit(1);
}

const packageJsonPath = path.join(process.cwd(), "package.json");

let packageJson;

if (!fs.existsSync(packageJsonPath)) {
  packageJson = { scripts: {} };
  console.log("📦 No package.json found — creating one...");
} else {
  packageJson = JSON.parse(fs.readFileSync(packageJsonPath, "utf8"));
}

packageJson.scripts = {
  ...packageJson.scripts,
  start: `shopify theme pull --theme ${themeId} --store=${storeUrl} && shopify theme dev --theme ${themeId} --store=${storeUrl}`,
  dev: `shopify theme dev --theme ${themeId} --store=${storeUrl}`,
  push: `shopify theme push --theme ${themeId} --store=${storeUrl}`,
  pull: `shopify theme pull --theme ${themeId} --store=${storeUrl}`,
  "theme-list": `shopify theme list --store=${storeUrl}`,
};

fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));

console.log("✅ package.json updated");

const vscodeDir = path.join(process.cwd(), ".vscode");
if (!fs.existsSync(vscodeDir)) {
  fs.mkdirSync(vscodeDir, { recursive: true });
}

const vscodeSettings = {
  "files.associations": {
    "*.liquid": "liquid",
  },
  "[liquid]": {
    "editor.defaultFormatter": "Shopify.theme-check-vscode",
    "editor.formatOnSave": true,
  },
};

fs.writeFileSync(
  path.join(vscodeDir, "settings.json"),
  JSON.stringify(vscodeSettings, null, 2),
);

console.log("✅ .vscode/settings.json created");


const detailsTemplatePath = path.join(__dirname, "DETAILS.md");
const detailsOutputPath = path.join(process.cwd(), "DETAILS.md");

if (fs.existsSync(detailsTemplatePath)) {
  const detailsContent = fs.readFileSync(detailsTemplatePath, "utf8");

  fs.writeFileSync(detailsOutputPath, detailsContent);

  console.log("✅ DETAILS.md created");
} else {
  console.warn("⚠️ DETAILS.md template not found");
}

console.log("✅ DETAIL.md created");

console.log(`
🚀 Shopify project initialized

Theme ID: ${themeId}
Store: ${storeUrl}

Available Commands:

npm run start
npm run dev
npm run pull
npm run push
npm run theme-list
`);
