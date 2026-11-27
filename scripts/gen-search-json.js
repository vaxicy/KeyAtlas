/**
 * Rebuild data/search.json (the extension's flat search index) from
 * data/apps.json + data/shortcuts/*.json.
 *
 * Run after editing shortcut data: npm run gen:search
 */
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const DATA = path.join(ROOT, "data");

const apps = JSON.parse(fs.readFileSync(path.join(DATA, "apps.json"), "utf8"));
const shortcuts = [];

for (const app of apps) {
  const file = path.join(DATA, "shortcuts", app.file);
  if (!fs.existsSync(file)) continue;
  const items = JSON.parse(fs.readFileSync(file, "utf8"));
  shortcuts.push(...items);
}

fs.writeFileSync(path.join(DATA, "search.json"), JSON.stringify({ shortcuts }), "utf8");
console.log(`search.json rebuilt: ${apps.length} apps, ${shortcuts.length} shortcuts`);
