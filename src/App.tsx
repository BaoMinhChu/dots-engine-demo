import { useState } from "react";
import { DotMatrix } from "./components/ui/dot-matrix/dot-matrix";
import type { DotMatrixLatticeName } from "./components/ui/dot-matrix/dot-matrix-lattice";
import type { DotMatrixPatternName } from "./components/ui/dot-matrix/dot-matrix-patterns";

type PresetCard = {
  label: string;
  role: string;
  pattern: DotMatrixPatternName;
  lattice: DotMatrixLatticeName;
  color: string;
  value?: number;
};

const COMPANION_STATES: PresetCard[] = [
  { label: "Idle / Ambient", role: "Companion resting", pattern: "breathe", lattice: "circle", color: "#60a5fa" },
  { label: "Listening (Voice)", role: "Active mic capture", pattern: "voice", lattice: "circle", color: "#34d399" },
  { label: "Speaking (Spectrum)", role: "TTS audio output", pattern: "equalizer", lattice: "rounded", color: "#a78bfa" },
  { label: "Thinking", role: "Reasoning / tool call", pattern: "orbit", lattice: "circle", color: "#38bdf8" },
  { label: "Typing / Streaming", role: "Token generation", pattern: "typing", lattice: "capsule", color: "#818cf8" },
  { label: "Done / Confirmed", role: "Task complete", pattern: "check", lattice: "circle", color: "#22c55e" },
  { label: "Error / Blocked", role: "Needs attention", pattern: "cross", lattice: "circle", color: "#f87171" },
];

const DASHBOARD_LOADERS: PresetCard[] = [
  { label: "Syncing Feed", role: "Background poll", pattern: "scan", lattice: "rounded", color: "#38bdf8" },
  { label: "Telemetry / Radar", role: "Live health check", pattern: "radar", lattice: "circle", color: "#2dd4bf" },
  { label: "Compact Spinner", role: "Inline button loader", pattern: "spinner", lattice: "ring", color: "#93c5fd" },
  { label: "Progress Bar", role: "Determinate job", pattern: "progress", lattice: "bar", color: "#60a5fa", value: 0.68 },
  { label: "Progress Ring", role: "Upload / build %", pattern: "progressRing", lattice: "ring", color: "#34d399", value: 0.75 },
  { label: "Pulse Status", role: "Live connection dot", pattern: "pulse", lattice: "hex", color: "#f59e0b" },
  { label: "Sparkle / AI Action", role: "AI summary running", pattern: "sparkle", lattice: "square", color: "#c084fc" },
  { label: "Ripple Ping", role: "Incoming event", pattern: "ripple", lattice: "circle", color: "#f472b6" },
];

const LATTICES: DotMatrixLatticeName[] = ["circle", "square", "rounded", "ring", "capsule", "bar", "hex"];

export function App() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [size, setSize] = useState(48);
  const [paused, setPaused] = useState(false);
  const [overrideLattice, setOverrideLattice] = useState<"preset" | DotMatrixLatticeName>("preset");
  const [morphIndex, setMorphIndex] = useState(0);

  const activeMorph = COMPANION_STATES[morphIndex];

  return (
    <div className={`app ${theme}`}>
      <div className="wrap">
        <div className="topbar">
          <div>
            <h1 style={{ margin: 0, fontSize: "1.4rem" }}>Dots Engine Sandbox</h1>
            <div className="meta">Personal evaluation for companion &amp; dashboard loaders (HTML5 Canvas default)</div>
          </div>
          <div className="controls">
            <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
              Theme: {theme}
            </button>
            <button onClick={() => setPaused((p) => !p)}>
              {paused ? "Resume" : "Pause"}
            </button>
            <label className="meta">
              Size {size}px{" "}
              <input
                type="range"
                min={20}
                max={84}
                value={size}
                onChange={(e) => setSize(Number(e.target.value))}
              />
            </label>
            <select
              value={overrideLattice}
              onChange={(e) => setOverrideLattice(e.target.value as "preset" | DotMatrixLatticeName)}
            >
              <option value="preset">Lattice: Preset</option>
              {LATTICES.map((l) => (
                <option key={l} value={l}>
                  Lattice: {l}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="morph-banner">
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <DotMatrix
              pattern={activeMorph.pattern}
              lattice={overrideLattice === "preset" ? activeMorph.lattice : overrideLattice}
              size={Math.max(size, 56)}
              color={activeMorph.color}
              state={paused ? "paused" : "running"}
              aria-label={activeMorph.label}
            />
            <div>
              <strong>Live Morph Test — {activeMorph.label}</strong>
              <div className="meta">
                Click states below to verify smooth morphing between companion modes
              </div>
            </div>
          </div>
          <div className="controls">
            {COMPANION_STATES.map((item, idx) => (
              <button
                key={item.pattern}
                className={idx === morphIndex ? "active" : ""}
                onClick={() => setMorphIndex(idx)}
              >
                {item.pattern}
              </button>
            ))}
          </div>
        </div>

        <h2 className="section-title">Companion States</h2>
        <div className="grid">
          {COMPANION_STATES.map((item) => (
            <div className="card" key={item.label}>
              <div className="preview-box">
                <DotMatrix
                  pattern={item.pattern}
                  lattice={overrideLattice === "preset" ? item.lattice : overrideLattice}
                  size={size}
                  color={item.color}
                  state={paused ? "paused" : "running"}
                  aria-label={item.label}
                />
              </div>
              <div>
                <strong>{item.label}</strong>
                <div className="meta">
                  {item.role} · <code>{item.pattern}</code> / <code>{item.lattice}</code>
                </div>
              </div>
            </div>
          ))}
        </div>

        <h2 className="section-title">Dashboard Loaders</h2>
        <div className="grid">
          {DASHBOARD_LOADERS.map((item) => (
            <div className="card" key={item.label}>
              <div className="preview-box">
                <DotMatrix
                  pattern={item.pattern}
                  lattice={overrideLattice === "preset" ? item.lattice : overrideLattice}
                  size={size}
                  color={item.color}
                  value={item.value}
                  state={paused ? "paused" : "running"}
                  aria-label={item.label}
                />
              </div>
              <div>
                <strong>{item.label}</strong>
                <div className="meta">
                  {item.role} · <code>{item.pattern}</code> / <code>{item.lattice}</code>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}