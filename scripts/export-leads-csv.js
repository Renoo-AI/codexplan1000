import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const inputPath = path.join(root, "data", "leads.json");
const outputPath = path.join(root, "data", "leads.csv");

const leads = JSON.parse(fs.readFileSync(inputPath, "utf8"));

if (!Array.isArray(leads)) {
  throw new Error("data/leads.json must contain an array.");
}

const headers = Object.keys(leads[0] ?? {});
const escapeCsv = (value) => {
  const clean = value === null || value === undefined ? "" : String(value);
  return `"${clean.replaceAll('"', '""')}"`;
};

const rows = leads.map((lead) => headers.map((header) => escapeCsv(lead[header])).join(","));

fs.writeFileSync(outputPath, [headers.join(","), ...rows].join("\n"), "utf8");
console.log(`Exported ${leads.length} lead(s) to ${outputPath}`);
