// core.ts — freelancer service-contract draft builder (generic template,
// NOT legal advice; have the final contract reviewed by a lawyer).
export class ContractError extends Error {}
export interface Kpi { label_key: string; value: string }
export interface Item { label: string; tag_key: string; value: string; note: string; pct: number }
export interface Result {
  kpis: Kpi[]; items: Item[]; actions: string[]; document: string;
  summary: string; details: unknown;
}
interface Milestone { label: string; pct: number }
interface Input {
  language?: string; client?: string; freelancer?: string; scope?: string;
  deliverables?: string[]; fee?: number; currency?: string;
  milestones?: Milestone[]; payment_terms_days?: number;
  revisions_included?: number; ip_transfer?: string;
  confidentiality_months?: number; termination_notice_days?: number;
  start_date?: string; end_date?: string; governing_law?: string;
}

const T = {
  en: { title: "SERVICE CONTRACT (DRAFT)", parties: "Parties", scope: "Scope", deliverables: "Deliverables",
    fee: "Fee and payment", revisions: "Revisions", ip: "Intellectual property",
    confidentiality: "Confidentiality", term: "Term and termination", law: "Governing law",
    client: "Client", freelancer: "Freelancer", due: "due within", days: "days of each milestone",
    revText: "included revision rounds; extra rounds are quoted separately",
    ipFull: "Rights in the final deliverables transfer to the client upon full payment; the freelancer keeps pre-existing tools and know-how.",
    ipImmediate: "Rights transfer immediately on delivery (risk: before payment).",
    ipLicense: "The client receives a broad license to use the deliverables; ownership stays with the freelancer.",
    conf: "months of confidentiality for non-public information shared during the project",
    notice: "days written notice to terminate; work done until then is paid proportionally",
    lawPlaceholder: "[TO BE COMPLETED — jurisdiction/law chosen by the parties with legal advice]",
    sign: "Signatures", date: "Date",
    draft: "DRAFT generated locally from your inputs — not legal advice. Review with a lawyer before signing." },
  pt: { title: "CONTRATO DE PRESTAÇÃO DE SERVIÇOS (MINUTA)", parties: "Partes", scope: "Escopo", deliverables: "Entregáveis",
    fee: "Valor e pagamento", revisions: "Revisões", ip: "Propriedade intelectual",
    confidentiality: "Confidencialidade", term: "Prazo e rescisão", law: "Lei aplicável",
    client: "Cliente", freelancer: "Prestador(a)", due: "vencimento em", days: "dias de cada marco",
    revText: "rodadas de revisão incluídas; rodadas extras são orçadas à parte",
    ipFull: "Os direitos sobre os entregáveis finais são transferidos ao cliente após o pagamento integral; o prestador mantém ferramentas e know-how preexistentes.",
    ipImmediate: "Os direitos são transferidos imediatamente na entrega (risco: antes do pagamento).",
    ipLicense: "O cliente recebe licença ampla de uso dos entregáveis; a titularidade fica com o prestador.",
    conf: "meses de confidencialidade para informações não públicas compartilhadas no projeto",
    notice: "dias de aviso por escrito para rescindir; o trabalho feito até então é pago proporcionalmente",
    lawPlaceholder: "[A COMPLETAR — jurisdição/lei escolhida pelas partes com orientação jurídica]",
    sign: "Assinaturas", date: "Data",
    draft: "MINUTA gerada localmente a partir dos seus dados — não é consultoria jurídica. Revise com um advogado antes de assinar." },
  es: { title: "CONTRATO DE PRESTACIÓN DE SERVICIOS (BORRADOR)", parties: "Partes", scope: "Alcance", deliverables: "Entregables",
    fee: "Honorarios y pago", revisions: "Revisiones", ip: "Propiedad intelectual",
    confidentiality: "Confidencialidad", term: "Plazo y terminación", law: "Ley aplicable",
    client: "Cliente", freelancer: "Prestador(a)", due: "vencimiento en", days: "días de cada hito",
    revText: "rondas de revisión incluidas; las rondas extra se cotizan aparte",
    ipFull: "Los derechos sobre los entregables finales se transfieren al cliente tras el pago completo; el prestador conserva herramientas y know-how preexistentes.",
    ipImmediate: "Los derechos se transfieren inmediatamente al entregar (riesgo: antes del pago).",
    ipLicense: "El cliente recibe una licencia amplia de uso de los entregables; la titularidad queda con el prestador.",
    conf: "meses de confidencialidad para información no pública compartida en el proyecto",
    notice: "días de aviso por escrito para terminar; el trabajo hecho hasta entonces se paga proporcionalmente",
    lawPlaceholder: "[A COMPLETAR — jurisdicción/ley elegida por las partes con asesoría jurídica]",
    sign: "Firmas", date: "Fecha",
    draft: "BORRADOR generado localmente desde tus datos: no es asesoría jurídica. Revísalo con un abogado antes de firmar." },
} as const;

export function demoInput(): Input {
  return {
    language: "en", client: "Padaria Trigo Real (fictional)", freelancer: "Ana Souza (fictional)",
    scope: "Design and build a one-page website with online menu and contact form.",
    deliverables: ["Homepage design", "Responsive HTML/CSS page", "Contact form wired to client email", "One training call"],
    fee: 4800, currency: "BRL",
    milestones: [{ label: "Signing", pct: 40 }, { label: "Design approval", pct: 30 }, { label: "Launch", pct: 30 }],
    payment_terms_days: 7, revisions_included: 2, ip_transfer: "on_full_payment",
    confidentiality_months: 12, termination_notice_days: 15,
    start_date: "2027-01-10", end_date: "2027-02-20", governing_law: "",
  };
}

export function buildContract(raw: unknown): Result {
  if (!raw || typeof raw !== "object") throw new ContractError("input must be a JSON object");
  const inp = raw as Input;
  const lang = (["en", "pt", "es"].includes(inp.language ?? "") ? inp.language : "en") as keyof typeof T;
  const t = T[lang];
  const fee = Number(inp.fee ?? 0);
  if (!(fee > 0)) throw new ContractError("fee must be > 0");
  const milestones = inp.milestones?.length ? inp.milestones : [{ label: "Signing", pct: 50 }, { label: "Delivery", pct: 50 }];
  const pctSum = milestones.reduce((s, m) => s + Number(m.pct || 0), 0);
  if (Math.abs(pctSum - 100) > 0.001) throw new ContractError(`milestone percentages must sum to 100 (got ${pctSum})`);
  if (inp.start_date && inp.end_date && inp.end_date < inp.start_date)
    throw new ContractError("end_date is before start_date");
  const revisions = Number(inp.revisions_included ?? 0);
  const missing: string[] = [];
  if (!inp.client) missing.push("client");
  if (!inp.freelancer) missing.push("freelancer");
  if (!inp.scope) missing.push("scope");
  if (!inp.deliverables?.length) missing.push("deliverables");
  if (!inp.governing_law) missing.push("governing_law");
  if (!inp.start_date || !inp.end_date) missing.push("dates");
  const warnings: string[] = [];
  if (revisions > 5) warnings.push("cap_revisions");
  if (inp.ip_transfer === "immediate") warnings.push("ip_after_payment");
  if (missing.length) warnings.push("fill_missing");
  const totalFields = 9;
  const score = Math.round(((totalFields - missing.length) / totalFields) * 100);
  const cur = inp.currency || "BRL";
  const schedule = milestones.map((m) => ({ label: m.label, pct: m.pct, amount: Math.round(fee * m.pct) / 100 }));
  const ipText = inp.ip_transfer === "immediate" ? t.ipImmediate
    : inp.ip_transfer === "license" ? t.ipLicense : t.ipFull;
  const clauses: [string, string][] = [
    [t.parties, `${t.client}: ${inp.client || "[ ]"}\n${t.freelancer}: ${inp.freelancer || "[ ]"}`],
    [t.scope, inp.scope || "[ ]"],
    [t.deliverables, (inp.deliverables ?? []).map((d) => `- ${d}`).join("\n") || "[ ]"],
    [t.fee, `${cur} ${fee.toFixed(2)} — ` + schedule.map((s) => `${s.label}: ${s.pct}% (${cur} ${s.amount.toFixed(2)})`).join("; ")
      + `. ${t.due} ${inp.payment_terms_days ?? 7} ${t.days}.`],
    [t.revisions, `${revisions} ${t.revText}.`],
    [t.ip, ipText],
    [t.confidentiality, `${inp.confidentiality_months ?? 12} ${t.conf}.`],
    [t.term, `${inp.start_date || "[ ]"} → ${inp.end_date || "[ ]"}; ${inp.termination_notice_days ?? 15} ${t.notice}.`],
    [t.law, inp.governing_law || t.lawPlaceholder],
  ];
  const document = `${t.title}\n${t.draft}\n\n` +
    clauses.map(([h, b], i) => `${i + 1}. ${h}\n${b}`).join("\n\n") +
    `\n\n${t.sign}: ______________________   ______________________\n${t.date}: ____/____/________`;
  const items: Item[] = clauses.map(([h, b], i) => ({
    label: `${i + 1}. ${h}`, tag_key: b.includes("[") ? "missing" : "ready",
    value: b.split("\n")[0].slice(0, 60), note: b.slice(0, 140), pct: b.includes("[") ? 30 : 100,
  }));
  const actions = [...new Set([...warnings, "review_lawyer", "sign_both", "keep_records"])];
  return {
    kpis: [
      { label_key: "k_score", value: `${score}%` },
      { label_key: "k_clauses", value: String(clauses.length) },
      { label_key: "k_fee", value: `${cur} ${fee.toFixed(0)}` },
      { label_key: "k_warnings", value: String(warnings.length) },
    ],
    items, actions, document,
    summary: `${inp.freelancer || "?"} → ${inp.client || "?"} · ${cur} ${fee.toFixed(2)} · completeness ${score}% · missing: ${missing.join(", ") || "none"} · warnings: ${warnings.length}`,
    details: { missing, warnings, schedule, score },
  };
}
export function demoResult(): Result { return buildContract(demoInput()); }
export function chartItems(): { label: string; value: number; text: string }[] {
  const inp = demoInput();
  return (inp.milestones ?? []).map((m) => ({
    label: m.label, value: (inp.fee ?? 0) * m.pct / 100,
    text: `${inp.currency} ${((inp.fee ?? 0) * m.pct / 100).toFixed(0)}`,
  }));
}
