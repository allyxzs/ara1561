<p align="center"><img src="assets/demo.gif" alt="ARA 1561 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1561 logo" width="120"></p>

# ARA 1561 — Constructor de Contrato Freelance

**Un escritorio ordenado para contratos de servicios: cláusulas, cronograma de pago y lista de verificación — redactado localmente.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1561/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1561 arma un borrador de contrato de servicios en lenguaje sencillo desde los campos que aportas: partes, alcance, entregables, honorarios e hitos de pago, revisiones, transferencia de propiedad intelectual, confidencialidad, aviso de terminación y espacio para la ley aplicable. Puntúa la completitud, marca vacíos riesgosos (revisiones ilimitadas, transferencia de PI antes del pago, alcance ausente) e imprime una lista de firma. El borrador puede generarse en inglés, portugués o español.

- Vista previa del contrato en papel junto a la lista de cláusulas, en un escritorio freelance
- Puntuación de completitud con avisos explícitos de campos faltantes
- Cronograma de hitos de pago que debe sumar 100%
- Interfaz trilingüe EN (predeterminado) / PT / ES con preferencia guardada
- CLI + API JSON local, demo sin conexión determinista, gráfico SVG del propio código

## Interfaz

![ARA 1561](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Cómo ejecutar

Sin dependencias externas. Solo biblioteca estándar. (TypeScript)

```bash
./bin/ara1561 demo
./bin/ara1561 build exemplo/contrato.json
./bin/ara1561 grafico assets/grafico.svg
./bin/ara1561 serve   # http://127.0.0.1:15610
make check
```

## Demo determinista

```text
ARA 1561 — Freelancer Contract Builder (demo, 2026-12-18)
- 1. Parties                         ready        Client: Padaria Trigo Real (fictional)
- 2. Scope                           ready        Design and build a one-page website with online menu and con
- 3. Deliverables                    ready        - Homepage design
- 4. Fee and payment                 ready        BRL 4800.00 — Signing: 40% (BRL 1920.00); Design approval: 3
- 5. Revisions                       ready        2 included revision rounds; extra rounds are quoted separate
- 6. Intellectual property           ready        Rights in the final deliverables transfer to the client upon
- 7. Confidentiality                 ready        12 months of confidentiality for non-public information shar
- 8. Term and termination            ready        2027-01-10 → 2027-02-20; 15 days written notice to terminate
- 9. Governing law                   missing      [TO BE COMPLETED — jurisdiction/law chosen by the parties wi
Ana Souza (fictional) → Padaria Trigo Real (fictional) · BRL 4800.00 · completeness 89% · missing: governing_law · warnings: 1
k_score: 89%
k_clauses: 9
k_fee: BRL 4800
k_warnings: 1
```

## Entrada de ejemplo

[`exemplo/contrato.json`](exemplo/contrato.json) — datos ficticios y fijos (fecha de referencia 2026-12-18), totalmente sin conexión.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1561","porta":15610}` — verificación de salud |
| GET | `/api/demo` | resumen de la demo determinista |
| POST | `/api/build` | análisis principal (cuerpo JSON como el ejemplo) |

## Pruebas

```bash
make check
```

Las pruebas cubren el núcleo, errores, gráfico determinista, la página trilingüe (mismo conjunto de claves i18n en EN/PT/ES, selector, preferencia guardada, inglés predeterminado) y los tres README enlazándose.

## Privacidad

Local y privado: el servidor escucha solo en `127.0.0.1:15610`, sin red externa, sin CDN, sin telemetría, sin cuenta. Tus datos quedan en tus archivos y en este proceso.

## Límites honestos

Límites jurídicos honestos: esto genera un BORRADOR genérico desde tus datos. NO es asesoría jurídica ni sustituye a un abogado; la exigibilidad, el régimen fiscal, las reglas de consumo/trabajo y las cláusulas obligatorias varían por jurisdicción y por la relación real entre las partes. Haz revisar el contrato final por un profesional calificado donde operas y nunca firmes un borrador que no entiendes.

## Licencia

MIT — ver [LICENSE](LICENSE). Copyright (c) 2026 allyxzs.
