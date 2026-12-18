import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { DICIONARIOS, paginaHtml } from "../src/pagina.ts";

test("en/pt/es dictionaries share the exact same key set, all non-empty", () => {
  const en = Object.keys(DICIONARIOS.en).sort();
  assert.deepEqual(Object.keys(DICIONARIOS.pt).sort(), en);
  assert.deepEqual(Object.keys(DICIONARIOS.es).sort(), en);
  for (const lang of ["en", "pt", "es"] as const)
    for (const [k, v] of Object.entries(DICIONARIOS[lang]))
      assert.ok(typeof v === "string" && v.trim().length > 0, `${lang}.${k} empty`);
});
test("served HTML embeds dictionaries, selector, EN default, localStorage", () => {
  const html = paginaHtml();
  for (const l of ["en", "pt", "es"]) assert.ok(html.includes(`data-lang="${l}"`));
  assert.ok(html.includes('localStorage.getItem("ara1561-lang")||"en"'));
  assert.ok(html.includes('localStorage.setItem("ara1561-lang"'));
  assert.ok(html.includes('<html lang="en">'));
  assert.ok(!/https?:\/\/(?!127\.0\.0\.1)/.test(html), "no external resources/CDN");
});
test("the 3 READMEs exist and link to each other", () => {
  const root = new URL("..", import.meta.url);
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    assert.ok(existsSync(new URL(f, root)), `${f} missing`);
    const text = readFileSync(new URL(f, root), "utf-8");
    for (const link of ["README.pt-BR.md", "README.es.md", "assets/demo.gif", "127.0.0.1:15610"])
      assert.ok(text.includes(link), `${f} missing ${link}`);
  }
});
