"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Duration: ~2.2 s total  (count 0→100 in ~1.8 s, then 400 ms hold)
    const totalMs = 1800;
    const steps = 100;
    const interval = totalMs / steps;

    let current = 0;
    const timer = setInterval(() => {
      current += 1;
      setCount(current);
      if (current >= 100) {
        clearInterval(timer);
        // Hold at 100 for a moment, then fade out
        setTimeout(() => setVisible(false), 400);
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#0A0A0A] select-none"
        >
          {/* Logo mark */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col items-center gap-1 mb-16"
          >
            {/* Minimal wordmark */}
            <span
              className="font-bebas italic text-white tracking-[0.25em] uppercase"
              style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
            >
              PRIME
            </span>
            <div className="w-8 h-[1px] bg-[#FF0000]" />
            <span className="font-jakarta text-[#A3A3A3] text-xs tracking-[0.5em] uppercase">
              by Silio AI
            </span>
          </motion.div>

          {/* Counter */}
          <div className="relative flex items-end gap-1">
            <motion.span
              key={count}
              className="font-bebas text-white tabular-nums leading-none"
              style={{ fontSize: "clamp(5rem, 18vw, 13rem)" }}
            >
              {String(count).padStart(3, "0")}
            </motion.span>
            <span
              className="font-bebas text-[#FF0000] mb-3"
              style={{ fontSize: "clamp(1.5rem, 4vw, 3rem)" }}
            >
              %
            </span>
          </div>

          {/* Progress bar */}
          <div className="absolute bottom-0 left-0 w-full h-[2px] bg-white/10">
            <motion.div
              className="h-full bg-[#FF0000] origin-left"
              style={{ scaleX: count / 100 }}
              transition={{ duration: 0.05 }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
