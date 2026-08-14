"use strict";

const fs = require("fs");
const path = require("path");
const assert = require("assert");

const htmlPath = path.resolve(__dirname, "..", "index.html");
const html = fs.readFileSync(htmlPath, "utf8");
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(match => match[1]);

assert.equal(scripts.length, 1, "index.html doit contenir un script applicatif unique");
new Function(scripts[0])();

const api = globalThis.__AJI_REAPPRO_API__;
assert.ok(api, "L'API de test doit être exposée hors navigateur");

for (const view of ["cockpit", "propositions", "commandes", "articles", "fournisseurs", "journal", "parametres"]) {
  assert.ok(html.includes(`id="view-${view}"`), `Vue manquante : ${view}`);
}

const csv = [
  "CodeArticle;Designation;Fournisseur;Stock;StockMini;StockMaxi;Ventes30J;EnCommande;DelaiJours;Colisage;PrixAchat",
  "A-1;Article test;FOU;0;5;20;30;0;4;6;12,50"
].join("\n");

const rows = api.parseCsv(csv);
assert.equal(rows.length, 1, "Une ligne CSV doit être lue");

const checked = api.validateImportRows(rows);
assert.equal(checked.valid.length, 1, "La ligne CSV doit être valide");
assert.equal(checked.valid[0].price, 12.5, "La décimale française doit être convertie");

const result = api.compute(checked.valid[0], { horizonDays: 21, warningDays: 7 });
assert.equal(result.priority, "rupture", "Un article sans stock et avec ventes doit être en rupture");
assert.equal(result.orderQty % 6, 0, "La proposition doit respecter le colisage");
assert.ok(result.orderQty >= 20, "La proposition doit atteindre la cible calculée");

const invalid = api.validateImportRows([{ CodeArticle: "X", Designation: "X", StockMini: "10", StockMaxi: "5" }]);
assert.equal(invalid.valid.length, 0, "Une ligne mini > maxi doit être refusée");
assert.ok(invalid.errors[0].includes("mini supérieur"), "L'anomalie mini/maxi doit être expliquée");

assert.ok(api.csvCell("=HYPERLINK(\"x\")").startsWith("\"'="), "Une formule CSV doit être neutralisée");

console.log(`PASS - AJI Réappro V1.0.0 - ${html.length} caractères - proposition test ${result.orderQty}`);

