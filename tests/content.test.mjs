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
const localeStore = await loadData("../src/lib/locale-store.ts");
const { projectBadges } = await loadData("../src/lib/project-badges.ts");

test("three original ranking badges have local images and canonical destination links", async () => {
  const badges = Object.values(projectBadges).flat();
  assert.equal(badges.length, 3);
  assert.equal(projectBadges.evolver.length, 1);
  assert.equal(projectBadges.autoresearch.length, 2);
  assert.equal(new URL(projectBadges.evolver[0].href).pathname, "/repositories/26015");
  assert.equal(new URL(projectBadges.autoresearch[0].href).pathname, "/repositories/202902");
  assert.equal(projectBadges.autoresearch[1].href, "https://huggingface.co/papers/2608.17906");
  for (const badge of badges) {
    const svg = await readFile(new URL(`../public${badge.src}`, import.meta.url), "utf8");
    assert.ok(svg.includes("<svg"));
    assert.ok(!svg.includes("<script"));
    assert.ok(svg.includes("#1"));
    assert.ok(badge.alt.includes("#1"));
  }
});

test("language preferences handle hydration, storage failures, cross-tab updates, and cleanup", () => {
  const windowDescriptor = Object.getOwnPropertyDescriptor(globalThis, "window");
  const storageDescriptor = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  let stored = "zh";
  let denyRead = false;
  let denyWrite = false;
  const events = new EventTarget();
  Object.defineProperty(globalThis, "window", { configurable: true, value: events });
  Object.defineProperty(globalThis, "localStorage", { configurable: true, value: {
    getItem() { if (denyRead) throw new Error("storage disabled"); return stored; },
    setItem(_key, value) { if (denyWrite) throw new Error("quota exceeded"); stored = value; },
  } });
  let unsubscribe;
  try {
    assert.equal(localeStore.getServerLocale(), "en");
    let notifications = 0;
    unsubscribe = localeStore.subscribeLocale(() => notifications++);
    assert.equal(localeStore.getLocale(), "zh");
    localeStore.switchLocale("en");
    assert.equal(stored, "en");
    assert.equal(localeStore.getLocale(), "en");
    denyWrite = true;
    localeStore.switchLocale("ja");
    assert.equal(stored, "en");
    assert.equal(localeStore.getLocale(), "ja", "failed writes must not restore the old stored language");
    stored = "zh";
    events.dispatchEvent(new Event("storage"));
    assert.equal(localeStore.getLocale(), "zh");
    stored = "invalid";
    events.dispatchEvent(new Event("storage"));
    assert.equal(localeStore.getLocale(), "zh");
    denyRead = true;
    localeStore.switchLocale("ja");
    assert.equal(localeStore.getLocale(), "ja");
    unsubscribe();
    const previousNotifications = notifications;
    events.dispatchEvent(new Event("storage"));
    events.dispatchEvent(new Event("localechange"));
    assert.equal(notifications, previousNotifications);
  } finally {
    unsubscribe?.();
    if (windowDescriptor) Object.defineProperty(globalThis, "window", windowDescriptor);
    else delete globalThis.window;
    if (storageDescriptor) Object.defineProperty(globalThis, "localStorage", storageDescriptor);
    else delete globalThis.localStorage;
  }
});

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
