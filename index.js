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
  packageJson = JSON.parse(fs.readFileSync(packageJsonPath, "utf-8"));
}

packageJson.scripts = {
  ...packageJson.scripts,
  dev: `shopify theme dev --theme ${themeId} --store=${storeUrl}`,
  push: `shopify theme push --theme ${themeId} --store=${storeUrl}`,
  pull: `shopify theme pull --theme ${themeId} --store=${storeUrl}`,
  "theme-list": `shopify theme list --store=${storeUrl}`,
};

fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));

console.log(`
✅ Shopify scripts initialized
Theme ID: ${themeId}
Store: ${storeUrl}
`);
