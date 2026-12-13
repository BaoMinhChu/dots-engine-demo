# Dots Engine — Companion & Dashboard Loader Sandbox

Isolated personal React + Vite + TypeScript evaluation of [Dots Engine](https://dotsengine.dev) (`dot-matrix` registry, HTML5 Canvas default renderer + Web Worker bake pool).

## Quick Start

```bash
npm install
npm run dev
```

Production build check:

```bash
npm run build
```

## Candidate Mapping

### Companion States
| State | Pattern | Lattice | Notes |
| --- | --- | --- | --- |
| Idle / Ambient | `breathe` | `circle` | Calm low-motion resting presence |
| Listening | `voice` | `circle` | Reactive mic-active feel |
| Speaking | `equalizer` | `rounded` | Audio output indicator |
| Thinking | `orbit` | `circle` | Reasoning / tool execution |
| Streaming | `typing` | `capsule` | Token generation |
| Confirmed | `check` | `circle` | Completion feedback |
| Error / Blocked | `cross` | `circle` | Attention state |

### Dashboard Loaders
- `scan` (`rounded`) — syncing / background poll
- `radar` (`circle`) — live telemetry / health check
- `spinner` (`ring`) — compact inline button loader
- `progress` (`bar`) & `progressRing` (`ring`) — determinate `value` (0–1) progress
- `pulse` (`hex`), `sparkle` (`square`), `ripple` (`circle`) — live status / AI action / event ping

## Integration Notes
- Source lives directly in `src/components/ui/dot-matrix/` (28 files copied via shadcn registry model — full ownership).
- Runtime deps: `@ui-sdk/core` and `@ui-sdk/react` (plus React 19).
- Smooth morphing happens automatically when switching `pattern` / `lattice` on the same `<DotMatrix />` instance.