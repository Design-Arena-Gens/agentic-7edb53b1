"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ParticleField } from "@/components/ParticleField";
import { Timeline } from "@/components/Timeline";

type Scene = {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  narration: string;
  quote: string;
  accent: string;
  background: string;
};

const SCENE_DURATION = 9000; // ms

const scenes: Scene[] = [
  {
    id: "origins",
    label: "Origins",
    title: "Life ignites in stardust",
    subtitle: "Every heartbeat is an echo of the cosmic dawn.",
    narration:
      "In the quiet cradle of the universe, gravity whispers atoms together. Stars awaken, and within their radiant forge, carbon dreams of consciousness. Life begins as light turned inward.",
    quote: "“We are a way for the cosmos to know itself.” — Carl Sagan",
    accent: "from-cyan-400 to-blue-500",
    background:
      "radial-gradient(circle at 20% 20%, rgba(56,189,248,0.35), transparent 55%), radial-gradient(circle at 80% 30%, rgba(14,165,233,0.25), transparent 60%), rgba(2,6,23,1)"
  },
  {
    id: "emergence",
    label: "Emergence",
    title: "Cells learn to sing together",
    subtitle: "Cooperation becomes a symphony of survival.",
    narration:
      "Water cradles possibility. Molecules spiral into code. What was once chaos learns rhythm, and the first communities of cells compose the opening verse of evolution.",
    quote: "“Life did not take over the world by combat, but by networking.” — Lynn Margulis",
    accent: "from-emerald-400 to-teal-500",
    background:
      "radial-gradient(circle at 15% 70%, rgba(52,211,153,0.35), transparent 55%), radial-gradient(circle at 75% 60%, rgba(20,184,166,0.2), transparent 60%), rgba(3,7,18,1)"
  },
  {
    id: "growth",
    label: "Growth",
    title: "Forests breathe our future",
    subtitle: "The Earth inhales sunlight and exhales possibility.",
    narration:
      "Roots weave through soil like memory, carrying stories of rain. Leaves unfurl antennas tuned to the sun, and the planet awakens in greens and gold. Life stretches towards new horizons.",
    quote: "“To hope is to plant a seed, and trust the sunlight will arrive.”",
    accent: "from-lime-300 to-amber-400",
    background:
      "radial-gradient(circle at 10% 30%, rgba(163,230,53,0.35), transparent 50%), radial-gradient(circle at 80% 70%, rgba(251,191,36,0.3), transparent 55%), rgba(7,9,18,1)"
  },
  {
    id: "connection",
    label: "Connection",
    title: "Hearts discover resonance",
    subtitle: "In our shared stories, time becomes meaningful.",
    narration:
      "We invent language to bridge the silence between us. Laughter ripples through gatherings. Love threads invisible constellations between souls. Alone, we survive; together, we live.",
    quote: "“Who we are is the sum of who we love.”",
    accent: "from-rose-400 to-amber-500",
    background:
      "radial-gradient(circle at 25% 50%, rgba(244,114,182,0.35), transparent 55%), radial-gradient(circle at 85% 45%, rgba(251,146,60,0.25), transparent 55%), rgba(10,10,26,1)"
  },
  {
    id: "resilience",
    label: "Resilience",
    title: "Storms carve wisdom",
    subtitle: "Adversity chisels the shape of our courage.",
    narration:
      "Mountains erode, yet rise again. The heart fractures, yet stitches itself stronger. Life learns to dance with impermanence, turning fractures into stained glass windows.",
    quote: "“The wound is the place where the light enters you.” — Rumi",
    accent: "from-indigo-400 to-sky-500",
    background:
      "radial-gradient(circle at 20% 80%, rgba(99,102,241,0.35), transparent 55%), radial-gradient(circle at 80% 20%, rgba(125,211,252,0.25), transparent 55%), rgba(8,8,26,1)"
  },
  {
    id: "continuum",
    label: "Continuum",
    title: "We return as starlight",
    subtitle: "Endings are invitations to begin again.",
    narration:
      "We pass stories forward like torches. Stardust dissolves into new constellations. Life is a loop of breath, and the universe exhales us back into possibility.",
    quote: "“What we call death is simply the horizon—we continue, unseen.”",
    accent: "from-sky-400 to-fuchsia-500",
    background:
      "radial-gradient(circle at 50% 20%, rgba(96,165,250,0.35), transparent 55%), radial-gradient(circle at 45% 80%, rgba(232,121,249,0.3), transparent 55%), rgba(4,6,20,1)"
  }
];

type PlayerState = {
  activeIndex: number;
  localElapsed: number;
  playing: boolean;
  completed: boolean;
};

export default function Page() {
  const [player, setPlayer] = useState<PlayerState>({
    activeIndex: 0,
    localElapsed: 0,
    playing: true,
    completed: false
  });

  const frameRef = useRef<number>();
  const lastTimestampRef = useRef<number>();

  useEffect(() => {
    if (!player.playing) {
      cancelAnimationFrame(frameRef.current ?? 0);
      lastTimestampRef.current = undefined;
      return;
    }

    const step = (timestamp: number) => {
      if (!lastTimestampRef.current) {
        lastTimestampRef.current = timestamp;
      }
      const delta = timestamp - lastTimestampRef.current;
      lastTimestampRef.current = timestamp;

      setPlayer((prev) => {
        if (!prev.playing) return prev;

        const nextElapsed = prev.localElapsed + delta;

        if (nextElapsed >= SCENE_DURATION) {
          const nextIndex = prev.activeIndex + 1;
          if (nextIndex >= scenes.length) {
            return {
              activeIndex: scenes.length - 1,
              localElapsed: SCENE_DURATION,
              playing: false,
              completed: true
            };
          }

          return {
            activeIndex: nextIndex,
            localElapsed: 0,
            playing: true,
            completed: false
          };
        }

        return { ...prev, localElapsed: nextElapsed };
      });

      frameRef.current = requestAnimationFrame(step);
    };

    frameRef.current = requestAnimationFrame(step);

    return () => cancelAnimationFrame(frameRef.current ?? 0);
  }, [player.playing]);

  const totalProgress = useMemo(() => {
    const sceneProgress = Math.min(player.localElapsed / SCENE_DURATION, 1);
    return (player.activeIndex + sceneProgress) / scenes.length;
  }, [player.activeIndex, player.localElapsed]);

  const activeScene = scenes[player.activeIndex];

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden">
      <ParticleField />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.1),transparent_55%)]" />
      <div className="relative z-10 flex min-h-screen flex-col justify-between px-6 pb-16 pt-16 sm:px-10 lg:px-16">
        <header className="mx-auto flex w-full max-w-6xl flex-col items-center gap-4 text-center">
          <motion.span
            className="text-xs uppercase tracking-[0.5em] text-slate-400/80"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6, ease: "easeOut" }}
          >
            a cinematic narrative
          </motion.span>
          <motion.h1
            className="max-w-3xl text-balance text-4xl font-semibold text-white md:text-6xl"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
          >
            Life, rendered in moments
          </motion.h1>
          <motion.p
            className="max-w-2xl text-pretty text-base text-slate-300 md:text-lg"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
          >
            Press play to journey through a visual-poetic video that follows life from cosmic
            origins to future horizons. Each chapter paints emotion via light, color, and motion.
          </motion.p>
        </header>

        <section className="relative mx-auto mt-8 flex w-full max-w-6xl flex-1 flex-col justify-center overflow-hidden rounded-3xl border border-white/10 bg-slate-900/40 shadow-[0_40px_120px_-60px_rgba(56,189,248,0.45)] backdrop-blur-xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeScene.id}
              className="relative flex min-h-[420px] flex-col justify-between gap-10 px-8 py-12 md:min-h-[520px] md:px-16 md:py-14"
              style={{ background: activeScene.background }}
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -28, scale: 0.98 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <SceneVisual accent={activeScene.accent} />
              <div className="flex flex-col gap-6">
                <motion.span
                  className="text-sm uppercase tracking-[0.35em] text-white/80"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
                >
                  {activeScene.label}
                </motion.span>
                <motion.h2
                  className="text-balance text-3xl font-semibold text-white drop-shadow-lg md:text-5xl"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35, duration: 0.7, ease: "easeOut" }}
                >
                  {activeScene.title}
                </motion.h2>
                <motion.p
                  className="text-pretty text-base text-white/80 md:text-lg"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45, duration: 0.7, ease: "easeOut" }}
                >
                  {activeScene.subtitle}
                </motion.p>
              </div>

              <div className="flex flex-col gap-4">
                <motion.p
                  className="max-w-3xl text-pretty text-base text-white/70 md:text-lg"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55, duration: 0.7, ease: "easeOut" }}
                >
                  {activeScene.narration}
                </motion.p>
                <motion.blockquote
                  className="border-l-4 border-white/40 pl-4 text-sm italic text-white/75 md:text-base"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.65, duration: 0.7, ease: "easeOut" }}
                >
                  {activeScene.quote}
                </motion.blockquote>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="absolute inset-0 rounded-3xl border border-white/10 mix-blend-overlay" />
        </section>

        <div className="mt-6 flex flex-col items-center gap-8">
          <Controls
            playing={player.playing}
            completed={player.completed}
            onToggle={() =>
              setPlayer((prev) => ({
                ...prev,
                playing: !prev.playing,
                completed: prev.completed && !prev.playing ? false : prev.completed
              }))
            }
            onReplay={() =>
              setPlayer({
                activeIndex: 0,
                localElapsed: 0,
                playing: true,
                completed: false
              })
            }
          />
          <Timeline
            scenes={scenes.map((scene) => ({ id: scene.id, label: scene.label }))}
            activeId={activeScene.id}
            progress={totalProgress}
          />
        </div>
      </div>
    </main>
  );
}

type ControlsProps = {
  playing: boolean;
  completed: boolean;
  onToggle: () => void;
  onReplay: () => void;
};

function Controls({ playing, completed, onToggle, onReplay }: ControlsProps) {
  return (
    <div className="flex items-center gap-4">
      <motion.button
        type="button"
        onClick={onToggle}
        className="rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-white shadow-lg shadow-cyan-500/20 transition hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
        whileTap={{ scale: 0.94 }}
      >
        {playing ? "Pause" : completed ? "Resume" : "Play"}
      </motion.button>
      <motion.button
        type="button"
        onClick={onReplay}
        className="rounded-full border border-white/10 bg-slate-900/70 px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-slate-200 transition hover:bg-slate-900/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
        whileTap={{ scale: 0.94 }}
      >
        Replay
      </motion.button>
    </div>
  );
}

function SceneVisual({ accent }: { accent: string }) {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-3xl">
      <motion.div
        className={`absolute -left-40 top-10 h-[360px] w-[360px] rounded-full blur-3xl bg-gradient-to-r ${accent} opacity-60`}
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
      />
      <motion.div
        className={`absolute -right-28 bottom-0 h-[320px] w-[320px] rounded-full blur-3xl bg-gradient-to-r ${accent} opacity-50`}
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: 32, ease: "linear" }}
      />
      <motion.div
        className="absolute inset-10 rounded-[48px] border border-white/10 bg-white/5 mix-blend-screen"
        animate={{
          boxShadow: [
            "0 40px 100px rgba(56,189,248,0.25)",
            "0 45px 110px rgba(244,114,182,0.25)",
            "0 40px 100px rgba(56,189,248,0.25)"
          ]
        }}
        transition={{ repeat: Infinity, duration: 24, ease: "easeInOut" }}
      />
      <div className="absolute inset-20 overflow-hidden rounded-[40px] bg-transparent">
        <motion.svg
          viewBox="0 0 600 400"
          className="h-full w-full opacity-70"
          initial={{ rotate: 0 }}
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 50, ease: "linear" }}
        >
          <defs>
            <radialGradient id="orbGradient" fx="30%" fy="30%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.45)" />
              <stop offset="60%" stopColor="rgba(147,197,253,0.2)" />
              <stop offset="100%" stopColor="rgba(15,23,42,0.1)" />
            </radialGradient>
          </defs>
          <circle cx="300" cy="200" r="180" fill="url(#orbGradient)" />
          <motion.circle
            cx="300"
            cy="200"
            r="140"
            stroke="rgba(255,255,255,0.25)"
            strokeWidth="1"
            fill="transparent"
            animate={{ scale: [1, 1.03, 1] }}
            transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }}
          />
          {Array.from({ length: 12 }, (_, idx) => {
            const angle = (idx / 12) * Math.PI * 2;
            const radius = 140;
            const x = 300 + Math.cos(angle) * radius;
            const y = 200 + Math.sin(angle) * radius;
            return (
              <motion.circle
                key={idx}
                cx={x}
                cy={y}
                r={idx % 3 === 0 ? 6 : 4}
                fill="rgba(255,255,255,0.4)"
                animate={{ opacity: [0.2, 0.7, 0.2], scale: [0.8, 1.1, 0.8] }}
                transition={{
                  repeat: Infinity,
                  duration: 10 + idx,
                  delay: idx * 0.15,
                  ease: "easeInOut"
                }}
              />
            );
          })}
        </motion.svg>
      </div>
    </div>
  );
}
