// main.ts — CLI of ARA 1561 Freelancer Contract Builder.
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { buildContract, demoResult, ContractError } from "./core.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export function printResult(r: ReturnType<typeof demoResult>, lang: string): void {
  const titles: Record<string, string> = { en: "Freelancer Contract Builder", pt: "Construtor de Contrato Freelancer", es: "Constructor de Contrato Freelance" };
  console.log(`ARA 1561 — ${titles[lang] ?? titles.en} (demo, 2026-12-18)`);
  for (const it of r.items) console.log(`- ${it.label.padEnd(34)} ${it.tag_key.padEnd(12)} ${it.value}`);
  console.log(r.summary);
  for (const k of r.kpis) console.log(`${k.label_key}: ${k.value}`);
  if (r.document) console.log("\n" + r.document);
}
export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  const li = argv.indexOf("--lang");
  const lang = li >= 0 && ["pt", "es"].includes(argv[li + 1]) ? argv[li + 1] : "en";
  try {
    if (cmd === "--version" || cmd === "version") console.log(`ara1561 ${VERSAO}`);
    else if (cmd === undefined || cmd === "demo") printResult(demoResult(), lang);
    else if (cmd === "build") {
      const file = rest.find((x) => !x.startsWith("--"));
      if (!file) throw new ContractError("usage: ara1561 build exemplo/contrato.json");
      printResult(buildContract(JSON.parse(readFileSync(file, "utf-8"))), lang);
    } else if (cmd === "grafico") {
      const file = rest.find((x) => !x.startsWith("--"));
      if (file) { writeFileSync(file, gerarGrafico()); console.log(`wrote ${file}`); }
      else process.stdout.write(gerarGrafico());
    } else if (cmd === "serve") servir(PORTA_PADRAO);
    else { console.error("commands: demo | build <file.json> | grafico [out.svg] | serve | --version [--lang en|pt|es]"); return 2; }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
