<p align="center"><img src="assets/demo.gif" alt="ARA 2053 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 2053 logo" width="120"></p>

# ARA 2053 — Panel Gemelo Digital de la Fábrica

**Toda la línea en un panel: cuello de botella primero, excusas después.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara2053/actions/workflows/ci.yml/badge.svg)

## Qué hace

Simula el gemelo de una línea de fábrica desde disponibilidad, tiempo de ciclo y defectos por estación: cada estación recibe una nota de eficiencia y el panel destaca el cuello de botella.

- Dark premium dashboard with its own visual metaphor (line), accent #e879f9
- Trilingual interface EN (default) / PT / ES with saved preference
- CLI + local JSON API, deterministic offline demo, chart SVG from the code itself

## Interfaz

![ARA 2053](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Cómo ejecutar

Sin dependencias externas. Solo biblioteca estándar. (TypeScript)

```bash
./bin/ara2053 demo
./bin/ara2053 simulate exemplo/items.json
./bin/ara2053 grafico assets/grafico.svg
./bin/ara2053 serve   # http://127.0.0.1:20530
make check
```

## Demo determinística

```text
ARA 2053 — Panel Gemelo Digital de la Fábrica (demo, 2026-12-18)
- Packaging               91.8  high
- Cutting                 83.5  high
- Assembly A              83.3  high
- Painting                73.0  moderate
- Welding                 67.2  moderate
- Assembly B              56.2  moderate
average 75.8 · top Packaging · 6 items
```

## Ejemplo de entrada

See [`exemplo/items.json`](exemplo/items.json) — Datos ficticios y fijos (fecha de referencia 2026-12-18), totalmente sin conexión. Cada elemento tiene nombre y tres campos numéricos: `uptime_pct` (Disponibilidad %), `cycle_time_s` (Tiempo de ciclo s), `defect_pct` (Tasa de defectos %).

## API local

| Method | Ruta | Descripción |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara2053","porta":20530}` (comprobación de salud) |
| GET | `/api/demo` | resumen de la demo determinística |
| POST | `/api/simulate` | analiza elementos y devuelve el resumen clasificado `{"items":[...]}` |

## Pruebas

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidad

Funciona solo en `127.0.0.1`, sin conexión, sin telemetría, sin CDN y sin nube. Tus datos nunca salen de tu máquina. La interfaz es trilingüe (EN por defecto, PT, ES) con la preferencia guardada en `localStorage`.

## Límites honestos

La nota por estación no es una simulación de eventos discretos: colas, buffers, cambios y variabilidad no se modelan. Úsala para apuntar preguntas, no para prometer producción.

## Licencia

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
