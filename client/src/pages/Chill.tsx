import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Chill() {
  const [phase, setPhase] = useState("Inhale");

  useEffect(() => {
    const interval = setInterval(() => {
      setPhase((prev) => (prev === "Inhale" ? "Exhale" : "Inhale"));
    }, 4000); // 4 seconds inhale, 4 seconds exhale
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden bg-slate-50">
      {/* Soothing gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50" />
      
      <div className="relative z-10 text-center space-y-12">
        <div className="space-y-4">
          <h1 className="text-3xl md:text-4xl font-serif text-slate-800">Chill Zone</h1>
          <p className="text-slate-500 max-w-md mx-auto">
            Just breathe. Everything is going to be okay. I'm right here with you.
          </p>
        </div>

        <div className="relative flex items-center justify-center py-12">
          {/* Outer glow rings */}
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              className="absolute rounded-full border border-indigo-200/50"
              animate={{
                width: phase === "Inhale" ? ["200px", "350px"] : ["350px", "200px"],
                height: phase === "Inhale" ? ["200px", "350px"] : ["350px", "200px"],
                opacity: phase === "Inhale" ? [0, 0.5, 0] : [0, 0.5, 0],
              }}
              transition={{
                duration: 4,
                ease: "easeInOut",
                delay: i * 0.2,
              }}
            />
          ))}

          {/* Main breathing circle */}
          <motion.div
            className="w-48 h-48 rounded-full bg-gradient-to-tr from-indigo-300 to-purple-300 flex items-center justify-center shadow-2xl shadow-indigo-200"
            animate={{
              scale: phase === "Inhale" ? 1.5 : 1,
            }}
            transition={{
              duration: 4,
              ease: "easeInOut",
            }}
          >
            <motion.span
              key={phase}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-white text-2xl font-light tracking-widest uppercase"
            >
              {phase}
            </motion.span>
          </motion.div>
        </div>

        <div className="glass-card px-8 py-4 rounded-full inline-block">
          <p className="text-sm font-medium text-slate-600">
            Relax • Breathe • Love
          </p>
        </div>
      </div>
    </div>
  );
}
