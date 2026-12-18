<p align="center"><img src="assets/demo.gif" alt="ARA 1561 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1561 logo" width="120"></p>

# ARA 1561 — Construtor de Contrato Freelancer

**Uma mesa arrumada para contratos de serviço: cláusulas, cronograma de pagamento e checklist — redigido localmente.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1561/actions/workflows/ci.yml/badge.svg)

## O que faz

O ARA 1561 monta uma minuta de contrato de serviços em linguagem simples a partir dos campos que você fornece: partes, escopo, entregáveis, valor e marcos de pagamento, revisões, transferência de propriedade intelectual, confidencialidade, aviso de rescisão e espaço para a lei aplicável. Ele pontua a completude, sinaliza lacunas arriscadas (revisões ilimitadas, transferência de PI antes do pagamento, escopo ausente) e imprime um checklist de assinatura. A minuta pode ser gerada em inglês, português ou espanhol.

- Prévia do contrato em papel ao lado da lista de cláusulas, numa mesa de freelancer
- Pontuação de completude com avisos explícitos de campos faltantes
- Cronograma de marcos de pagamento que precisa somar 100%
- Interface trilíngue EN (padrão) / PT / ES com preferência salva
- CLI + API JSON local, demo offline determinística, gráfico SVG do próprio código

## Interface

![ARA 1561](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Como rodar

Sem dependências externas. Só biblioteca padrão. (TypeScript)

```bash
./bin/ara1561 demo
./bin/ara1561 build exemplo/contrato.json
./bin/ara1561 grafico assets/grafico.svg
./bin/ara1561 serve   # http://127.0.0.1:15610
make check
```

## Demo determinística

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

## Entrada de exemplo

[`exemplo/contrato.json`](exemplo/contrato.json) — dados fictícios e fixos (data de referência 2026-12-18), totalmente offline.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1561","porta":15610}` — verificação de saúde |
| GET | `/api/demo` | resumo da demo determinística |
| POST | `/api/build` | análise principal (corpo JSON como o exemplo) |

## Testes

```bash
make check
```

Os testes cobrem o núcleo, erros, gráfico determinístico, a página trilíngue (mesmo conjunto de chaves i18n em EN/PT/ES, seletor, preferência salva, inglês padrão) e os três READMEs se linkando.

## Privacidade

Local e privado: o servidor escuta só em `127.0.0.1:15610`, sem rede externa, sem CDN, sem telemetria, sem conta. Seus dados ficam nos seus arquivos e neste processo.

## Limites honestos

Limites jurídicos honestos: isto gera uma MINUTA genérica a partir dos seus dados. NÃO é consultoria jurídica nem substitui um advogado; exigibilidade, regime fiscal, regras de consumo/trabalho e cláusulas obrigatórias variam por jurisdição e pela relação real entre as partes. Faça o contrato final ser revisado por profissional qualificado onde você atua e nunca assine uma minuta que você não entende.

## Licença

MIT — veja [LICENSE](LICENSE). Copyright (c) 2026 allyxzs.
