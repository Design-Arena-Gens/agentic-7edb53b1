import { motion } from "framer-motion";

type Scene = {
  id: string;
  label: string;
};

type TimelineProps = {
  scenes: Scene[];
  activeId: string;
  progress: number;
};

export function Timeline({ scenes, activeId, progress }: TimelineProps) {
  return (
    <div className="relative mx-auto mt-12 flex w-full max-w-4xl flex-col gap-6">
      <div className="relative h-1 w-full rounded-full bg-slate-800/60">
        <motion.div
          className="absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-life to-dawn"
          style={{ width: `${progress * 100}%` }}
          transition={{ ease: "easeInOut" }}
        />
      </div>
      <div className="grid grid-cols-6 gap-3 text-xs uppercase tracking-[0.2em] text-slate-400 md:text-sm">
        {scenes.map((scene) => (
          <motion.div
            key={scene.id}
            className="relative flex flex-col items-center gap-2"
            initial={false}
          >
            <motion.div
              className="h-3 w-3 rounded-full bg-slate-700"
              animate={{
                scale: activeId === scene.id ? 1.6 : 1,
                backgroundColor: activeId === scene.id ? "#38bdf8" : "#1e293b"
              }}
              transition={{ type: "spring", stiffness: 400, damping: 28 }}
            />
            <span className="hidden text-center font-medium text-slate-300 md:block">
              {scene.label}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
