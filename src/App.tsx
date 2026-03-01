import { useState, useRef } from "react";

// ─── Sound Definitions 
const SOUNDS = [
  { id: "rain",    emoji: "🌧️", name: "rain",    color: "#4fc3f7", src: "/sounds/rain.mp3"    },
  { id: "thunder", emoji: "🌩️", name: "thunder", color: "#9575cd", src: "/sounds/thunder.mp3" },
  { id: "insects", emoji: "🐦‍⬛", name: "insects", color: "#a5d6a7", src: "/sounds/insects.mp3" },
  { id: "fire",    emoji: "🔥", name: "fire",    color: "#ff8a65", src: "/sounds/fire.mp3"    },
  { id: "wind",    emoji: "💨", name: "wind",    color: "#80cbc4", src: "/sounds/wind.mp3"    },
  { id: "stream",  emoji: "💧", name: "stream",  color: "#4dd0e1", src: "/sounds/stream.mp3"  },
];
const SCENES = [
  {
    id: "default",
    emoji: "🌑",
    label: "Dark",
    bg: null,
    css: "radial-gradient(ellipse at 25% 15%,#0a1929 0%,#050c15 55%,#000 100%)",
  },
  {
    id: "forest",
    emoji: "⛰️",
    label: "Forest",
    bg: "/bg/forest.jpg",   
    css: null,
  },
  {
    id: "cozy",
    emoji: "🏠",
    label: "Cozy Home",
    bg: "/bg/room.jpg",       
    css: null,
  },
  {
    id: "campfire",
    emoji: "🏕️",
    label: "Campfire",
    bg: "/bg/camping.jpg",   
    css: null,
  },
  {
    id: "car",
    emoji: "🚗",
    label: "In Car",
    bg: "/bg/car.jpg",       
    css: null,
  },
];
// อาจจะเพิ่มได้ในอนาคต เช่น ร้านกาแฟ, ริมทะเล, ฯลฯ

// ─── Types 
type Sound = typeof SOUNDS[0];
type Scene = typeof SCENES[0];

interface SoundCardProps {
  sound: Sound;
  volume: number;
  active: boolean;
  onToggle: () => void;
  onVolume: (value: number) => void;
}

// ─── SoundCard 
function SoundCard({ sound, volume, active, onToggle, onVolume }: SoundCardProps) {
  const on = active && volume > 0;
  return (
    <div style={{
      background: on ? `linear-gradient(135deg,${sound.color}22,${sound.color}08)` : "rgba(0,0,0,0.35)",
      border: `1px solid ${on ? sound.color + "55" : "rgba(255,255,255,0.07)"}`,
      borderRadius: "18px", padding: "22px 16px 16px",
      display: "flex", flexDirection: "column", alignItems: "center", gap: "12px",
      transition: "all 0.3s ease", position: "relative", overflow: "hidden",
      backdropFilter: "blur(12px)",
    }}>
      {on && (
        <div style={{
          position: "absolute", top: "-10px", left: "50%", transform: "translateX(-50%)",
          width: "60px", height: "60px", borderRadius: "50%",
          background: sound.color, opacity: 0.15, filter: "blur(16px)", pointerEvents: "none",
        }} />
      )}
      <button onClick={onToggle} style={{
        fontSize: "36px", background: "none", border: "none", cursor: "pointer", lineHeight: 1,
        filter: on ? "none" : "grayscale(80%) opacity(0.45)",
        transform: on ? "scale(1.1)" : "scale(1)", transition: "all 0.3s ease",
      }}>{sound.emoji}</button>
      <span style={{
        color: on ? sound.color : "rgba(255,255,255,0.35)",
        fontFamily: "'Sarabun',sans-serif", fontSize: "13px", fontWeight: 600,
        letterSpacing: "0.05em", transition: "color 0.3s",
      }}>{sound.name}</span>
      <div style={{ width: "100%", padding: "0 2px" }}>
        <input type="range" min="0" max="100" value={volume}
          onChange={e => onVolume(Number(e.target.value))}
          style={{
            width: "100%", appearance: "none", height: "3px", borderRadius: "2px",
            outline: "none", cursor: "pointer",
            background: `linear-gradient(to right,${sound.color} ${volume}%,rgba(255,255,255,0.1) ${volume}%)`,
          }}
        />
        <div style={{ textAlign: "center", marginTop: "6px", color: "rgba(255,255,255,0.25)", fontSize: "10px", fontFamily: "monospace" }}>
          {volume}%
        </div>
      </div>
    </div>
  );
}

// ─── Scene Picker 
function ScenePicker({ current, onChange }: { current: Scene; onChange: (s: Scene) => void }) {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ position: "fixed", top: "20px", right: "20px", zIndex: 100 }}>
      {/* Toggle button */}
      <button
        onClick={() => setOpen(o => !o)}
        title="Change background"
        style={{
          width: "44px", height: "44px", borderRadius: "50%",
          background: "rgba(0,0,0,0.55)", border: "1px solid rgba(255,255,255,0.15)",
          backdropFilter: "blur(12px)", cursor: "pointer", fontSize: "20px",
          display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: "0 4px 20px rgba(0,0,0,0.4)",
          transition: "transform 0.25s ease",
          transform: open ? "rotate(30deg) scale(1.1)" : "rotate(0deg) scale(1)",
        }}
      >
        🎨
      </button>

      {/* Dropdown panel */}
      {open && (
        <div style={{
          position: "absolute", top: "54px", right: 0,
          background: "rgba(10,15,25,0.88)", backdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.1)", borderRadius: "16px",
          padding: "10px", display: "flex", flexDirection: "column", gap: "4px",
          minWidth: "155px", boxShadow: "0 8px 32px rgba(0,0,0,0.6)",
          animation: "fadeIn 0.15s ease",
        }}>
          <div style={{ fontSize: "10px", letterSpacing: "0.15em", color: "rgba(255,255,255,0.25)", padding: "4px 10px 6px", textTransform: "uppercase" }}>
            Scene
          </div>
          {SCENES.map(scene => (
            <button
              key={scene.id}
              onClick={() => { onChange(scene); setOpen(false); }}
              style={{
                display: "flex", alignItems: "center", gap: "10px",
                background: current.id === scene.id ? "rgba(255,255,255,0.12)" : "transparent",
                border: current.id === scene.id ? "1px solid rgba(255,255,255,0.18)" : "1px solid transparent",
                borderRadius: "10px", padding: "8px 12px", cursor: "pointer",
                color: current.id === scene.id ? "white" : "rgba(255,255,255,0.65)",
                fontFamily: "'Sarabun',sans-serif", fontSize: "13px",
                textAlign: "left", transition: "all 0.15s", width: "100%",
              }}
            >
              <span style={{ fontSize: "17px" }}>{scene.emoji}</span>
              <span>{scene.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Main App 
export default function ASMRMixer() {
  const [started, setStarted] = useState(false);
  const [volumes, setVolumes] = useState(() => Object.fromEntries(SOUNDS.map(s => [s.id, 0])));
  const [active, setActive]   = useState(() => Object.fromEntries(SOUNDS.map(s => [s.id, false])));
  const [master, setMaster]   = useState(80);
  const [scene, setScene]     = useState<Scene>(SCENES[0]);

  const audioRefs = useRef<{ [key: string]: HTMLAudioElement }>({});
  const masterRef = useRef(80);

  const handleStart = () => {
    SOUNDS.forEach(s => {
      const audio = new Audio(s.src);
      audio.loop = true;
      audio.volume = 0;
      audioRefs.current[s.id] = audio;
    });
    setStarted(true);
  };

  const handleToggle = (id: string) => {
    setActive(prev => {
      const next = !prev[id];
      const el = audioRefs.current[id];
      if (!el) return prev;
      if (next) {
        setVolumes(vols => {
          const vol = vols[id] > 0 ? vols[id] : 60;
          el.volume = (vol / 100) * (masterRef.current / 100);
          el.play().catch(() => {});
          return vols[id] > 0 ? vols : { ...vols, [id]: 60 };
        });
      } else {
        el.pause();
      }
      return { ...prev, [id]: next };
    });
  };

  const handleVolume = (id: string, val: number) => {
    setVolumes(prev => ({ ...prev, [id]: val }));
    const el = audioRefs.current[id];
    if (el) el.volume = (val / 100) * (masterRef.current / 100);
  };

  const handleMaster = (val: number) => {
    setMaster(val);
    masterRef.current = val;
    Object.entries(audioRefs.current).forEach(([id, el]) => {
      el.volume = ((volumes[id] ?? 0) / 100) * (val / 100);
    });
  };

  const playingNames = SOUNDS.filter(s => active[s.id] && volumes[s.id] > 0).map(s => s.name);

  // ── Background style 
  const bgStyle: React.CSSProperties = scene.bg
    ? { backgroundImage: `url(${scene.bg})`, backgroundSize: "cover", backgroundPosition: "center" }
    : { background: scene.css! };

  return (
    <div style={{
      minHeight: "100vh", ...bgStyle,
      fontFamily: "'Sarabun',sans-serif", color: "white", padding: "40px 16px",
      position: "relative", transition: "background-image 0.5s ease",
    }}>
      {/* Dark overlay สำหรับรูปภาพ ให้อ่านตัวหนังสือได้ */}
      {scene.bg && (
        <div style={{
          position: "fixed", inset: 0,
          background: "rgba(0,0,0,0.45)",
          pointerEvents: "none", zIndex: 0,
        }} />
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sarabun:wght@300;400;600;700&display=swap');
        * { box-sizing: border-box; }
        input[type=range] { -webkit-appearance: none; }
        input[type=range]::-webkit-slider-thumb {
          -webkit-appearance: none; width: 12px; height: 12px; border-radius: 50%;
          background: #fff; cursor: pointer; box-shadow: 0 0 5px rgba(255,255,255,0.4);
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      

      {/* Scene Picker */}
      <ScenePicker current={scene} onChange={setScene} />

      <div style={{ maxWidth: "720px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "44px" }}>
          <div style={{ fontSize: "11px", letterSpacing: "0.35em", color: "rgba(255,255,255,0.35)", marginBottom: "10px", textTransform: "uppercase" }}>
            Ambient Sound Mixer
          </div>
          <h1 style={{ fontSize: "clamp(30px,7vw,54px)", fontWeight: 300, margin: 0, lineHeight: 1.15, letterSpacing: "-0.02em" }}>
            🌧 <span style={{ fontWeight: 700, color: "#ffffff" }}> A S M R</span>
          </h1>
          <p style={{ color: "rgba(255,255,255,0.4)", marginTop: "10px", fontSize: "14px" }}>
            Mix the sounds as you like.
          </p>
        </div>
        {!started ? (
          <div style={{ textAlign: "center", paddingTop: "16px" }}>
            <button onClick={handleStart} style={{
               background: "linear-gradient(135deg, rgb(255, 255, 255/ 0%), rgb(255, 255, 255 / 0%))",
              border: "none", color: "white", fontSize: "17px",
              fontFamily: "'Sarabun',sans-serif", fontWeight: 600,
              padding: "16px 44px", borderRadius: "50px", cursor: "pointer",
              boxShadow: "0 0 36px rgba(79,195,247,0.25)", letterSpacing: "0.05em",
            }}>▶ Start to relax.</button>
            <p style={{ color: "rgba(255,255,255,0.3)", marginTop: "14px", fontSize: "12px" }}>
              You need to press the button first due to browser limitations.
            </p>
          </div>
        ) : (
          <>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(170px,1fr))", gap: "14px", marginBottom: "32px" }}>
              {SOUNDS.map(s => (
                <SoundCard
                  key={s.id} sound={s}
                  volume={volumes[s.id]} active={active[s.id]}
                  onToggle={() => handleToggle(s.id)}
                  onVolume={val => handleVolume(s.id, val)}
                />
              ))}
            </div>

            {/* Master Volume */}
            <div style={{
              background: "rgba(0,0,0,0.4)", backdropFilter: "blur(12px)",
              border: "1px solid rgba(255,255,255,0.07)", borderRadius: "18px", padding: "20px 28px",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <span style={{ fontSize: "18px" }}>🔊</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.3)", marginBottom: "8px", letterSpacing: "0.12em" }}>
                    MASTER VOLUME
                  </div>
                  <input type="range" min="0" max="100" value={master}
                    onChange={e => handleMaster(Number(e.target.value))}
                    style={{
                      width: "100%", appearance: "none", height: "4px", borderRadius: "2px",
                      outline: "none", cursor: "pointer",
                      background: `linear-gradient(to right,#fff ${master}%,rgba(255,255,255,0.1) ${master}%)`,
                    }}
                  />
                </div>
                <span style={{ fontFamily: "monospace", color: "rgba(255,255,255,0.35)", fontSize: "12px", minWidth: "34px", textAlign: "right" }}>
                  {master}%
                </span>
              </div>
            </div>

            <div style={{ textAlign: "center", marginTop: "24px", color: "rgba(255,255,255,0.3)", fontSize: "12px" }}>
              {playingNames.length > 0
                ? `🎵 Currently playing: ${playingNames.join(" · ")}`
                : "Tap the emoji to unmute. "} 
            </div>
          </>    
        )}
      </div>
    </div>
  );
}