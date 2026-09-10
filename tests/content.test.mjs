import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import ts from "typescript";

async function loadData(path) {
  const source = await readFile(new URL(path, import.meta.url), "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  });
  return import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`);
}

const { i18n } = await loadData("../src/lib/i18n.ts");
const { publications, scholarUrl } = await loadData("../src/lib/publications.ts");

for (const locale of ["en", "zh", "ja"]) {
  test(`${locale}: every translation is present and nonempty`, () => {
    assert.deepEqual(Object.keys(i18n[locale]).sort(), Object.keys(i18n.en).sort());
    for (const [key, value] of Object.entries(i18n[locale])) {
      assert.equal(typeof value, "string", key);
      assert.ok(value.trim().length > 0, key);
    }
    for (const key of ["nav_research", "network_link", "portrait_select", "evolver_rank", "evolver_clawhub", "autoresearch_rank", "autoresearch_hf"]) {
      assert.ok(i18n[locale][key], `${locale}.${key}`);
    }
    for (const paper of publications) {
      assert.ok(i18n[locale][`paper_${paper.id}`], `${locale}: ${paper.id}`);
    }
  });
}

test("all five publications have distinct verified identifiers and the correct author", () => {
  assert.equal(publications.length, 5);
  assert.deepEqual(publications.map((paper) => paper.arxiv), ["2608.23200", "2608.17906", "2604.15097", "2602.05004", "2310.08067"]);
  assert.equal(new Set(publications.map((paper) => paper.id)).size, 5);
  for (const paper of publications) {
    assert.ok(paper.title.length > 20);
    assert.ok(paper.authors.split(", ").includes("Haoyang Zhang"));
    assert.equal(paper.year, paper.id === "gamegpt" ? 2023 : 2026);
    if (paper.code) assert.equal(new URL(paper.code).hostname, "github.com");
  }
  assert.equal(new URL(scholarUrl).searchParams.get("user"), "u8RuXLQAAAAJ");
});

test("both portraits and the official logo are bundled locally", async () => {
  const portrait = await readFile(new URL("../public/portrait-2026.jpg", import.meta.url));
  const archive = await readFile(new URL("../public/avatar-new.png", import.meta.url));
  const logo = await readFile(new URL("../public/evomap-logo-white.svg", import.meta.url), "utf8");
  assert.equal(portrait.subarray(0, 2).toString("hex"), "ffd8");
  assert.ok(archive.length > 10000);
  assert.ok(logo.includes('viewBox="0 0 176 40"'));
  assert.ok(!logo.includes("<script"));
});
