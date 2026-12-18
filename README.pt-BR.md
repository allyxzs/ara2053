<p align="center"><img src="assets/demo.gif" alt="ARA 2053 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 2053 logo" width="120"></p>

# ARA 2053 — Painel Gêmeo Digital da Fábrica

**A linha inteira em um painel: gargalo primeiro, desculpas depois.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara2053/actions/workflows/ci.yml/badge.svg)

## O que faz

Simula o gêmeo de uma linha de fábrica a partir de disponibilidade, tempo de ciclo e defeitos por estação: cada estação recebe uma nota de eficiência e o painel destaca o gargalo.

- Dark premium dashboard with its own visual metaphor (line), accent #e879f9
- Trilingual interface EN (default) / PT / ES with saved preference
- CLI + local JSON API, deterministic offline demo, chart SVG from the code itself

## Interface

![ARA 2053](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Como rodar

Sem dependências externas. Só biblioteca padrão. (TypeScript)

```bash
./bin/ara2053 demo
./bin/ara2053 simulate exemplo/items.json
./bin/ara2053 grafico assets/grafico.svg
./bin/ara2053 serve   # http://127.0.0.1:20530
make check
```

## Demo determinística

```text
ARA 2053 — Painel Gêmeo Digital da Fábrica (demo, 2026-12-18)
- Packaging               91.8  high
- Cutting                 83.5  high
- Assembly A              83.3  high
- Painting                73.0  moderate
- Welding                 67.2  moderate
- Assembly B              56.2  moderate
average 75.8 · top Packaging · 6 items
```

## Exemplo de entrada

See [`exemplo/items.json`](exemplo/items.json) — Dados fictícios e fixos (data de referência 2026-12-18), totalmente offline. Cada item tem nome e três campos numéricos: `uptime_pct` (Disponibilidade %), `cycle_time_s` (Tempo de ciclo s), `defect_pct` (Taxa de defeitos %).

## API local

| Method | Rota | Descrição |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara2053","porta":20530}` (verificação de saúde) |
| GET | `/api/demo` | resumo da demo determinística |
| POST | `/api/simulate` | analisa itens e devolve o resumo classificado `{"items":[...]}` |

## Testes

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidade

Roda só em `127.0.0.1`, offline, sem telemetria, sem CDN e sem nuvem. Seus dados nunca saem da sua máquina. A interface é trilíngue (EN padrão, PT, ES) com a preferência salva em `localStorage`.

## Limites honestos

A nota por estação não é uma simulação de eventos discretos: filas, buffers, trocas e variabilidade não são modelados. Use para mirar perguntas, não para prometer produção.

## Licença

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
