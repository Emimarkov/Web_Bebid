"use client";

import { useRef, useState } from "react";
import Preloader from "@/components/Preloader";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";

// Total page height breakdown:
// Hero:    100vh  → 0% to 14.3%  of 700vh
// Sticky:  500vh  → 14.3% to 85.7%
// CTA:     100vh  → 85.7% to 100%
//
// Sticky sub-ranges (mapped within 14.3% – 85.7%):
//   Section 01: visible 14% → 38%
//   Section 02: visible 33% → 62%  (overlaps with 01)
//   Section 03: visible 58% → 84%  (overlaps with 02)
//   BG shift:   35% → 45%

export default function Home() {
  const [ready, setReady] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Track scroll inside the scrollable container
  const { scrollYProgress } = useScroll({ container: containerRef });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 20,
    restDelta: 0.001,
  });

  // ── Hero exit ──────────────────────────────────────────────
  const heroOpacity = useTransform(smoothProgress, [0, 0.13], [1, 0]);
  const heroY       = useTransform(smoothProgress, [0, 0.13], [0, -80]);

  // ── Sticky background colour ───────────────────────────────
  const stickyBg = useTransform(
    smoothProgress,
    [0.35, 0.45],
    ["#F3F3F3", "#0A0A0A"]
  );

  // ── Bottle cross-fade ──────────────────────────────────────
  const lightOpacity = useTransform(smoothProgress, [0.35, 0.44], [1, 0]);
  const darkOpacity  = useTransform(smoothProgress, [0.35, 0.44], [0, 1]);

  return (
    <>
      <Preloader onComplete={() => setReady(true)} />

    {/* IMPORTANT: overflow-y-auto on the scrollable container so
        useScroll({ container }) can track it correctly. */}
    <motion.main
      initial={{ opacity: 0 }}
      animate={ready ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      ref={containerRef}
      className="relative w-full h-screen overflow-y-auto overflow-x-hidden"
    >
      {/* ── 1. HERO: EDITORIAL SPLIT ────────────────────────── */}
      <motion.section
        style={{ opacity: heroOpacity, y: heroY }}
        className="relative h-screen w-full bg-[#E2E2E2] flex items-center overflow-hidden z-[70]"
      >
        <div className="w-full h-full grid grid-cols-1 md:grid-cols-[60%_40%]">

          {/* ── Left 60%: Marketing Copy ── */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-center px-10 md:px-20 lg:px-28 order-2 md:order-1 z-10"
          >
            {/* Eyebrow */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.45 }}
              transition={{ delay: 0.4 }}
              className="font-bebas text-base md:text-xl tracking-[0.35em] text-[#0A0A0A] mb-4 uppercase"
            >
              Sistema de Hidratación Avanzada
            </motion.p>

            {/* Main Title */}
            <h1
              className="font-bebas font-black italic leading-[0.88] tracking-tighter uppercase"
              style={{ fontSize: "clamp(4rem, 10vw, 8.5rem)" }}
            >
              PRIME
              <br />
              <span className="text-[#A3A3A3]">HYDRATION</span>
            </h1>

            {/* Sub-headline */}
            <p
              className="font-jakarta font-bold text-[#1a1a1a] mt-6 leading-tight"
              style={{ fontSize: "clamp(1.25rem, 2.5vw, 1.875rem)" }}
            >
              Desbloquea tu Máximo Rendimiento.
            </p>

            {/* Body copy */}
            <p
              className="font-jakarta mt-4 max-w-md leading-relaxed"
              style={{ fontSize: "clamp(0.95rem, 1.5vw, 1.2rem)", color: "#555555" }}
            >
              Revitaliza. Repone. Supera tus límites. La fórmula avanzada
              para la recuperación y el rendimiento máximo. Energía pura,
              sabor puro.
            </p>

            {/* CTA */}
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="group mt-10 self-start relative px-10 py-4 border-2 border-[#0A0A0A] overflow-hidden"
            >
              <div className="absolute inset-0 bg-[#0A0A0A] -translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
              <span className="relative z-10 font-bebas text-xl md:text-2xl tracking-[0.2em] text-[#0A0A0A] group-hover:text-white transition-colors duration-300">
                EXPLORAR LA FÓRMULA
              </span>
            </motion.button>
          </motion.div>

          {/* ── Right 40%: Video ── */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-center justify-center h-[45vh] md:h-full order-1 md:order-2"
            style={{
              maskImage: `
                linear-gradient(to right,  transparent 0%, black 35%),
                linear-gradient(to bottom, transparent 0%, black 18%)
              `,
              WebkitMaskImage: `
                linear-gradient(to right,  transparent 0%, black 35%),
                linear-gradient(to bottom, transparent 0%, black 18%)
              `,
              maskComposite: "intersect",
              WebkitMaskComposite: "source-in",
            }}
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-contain"
            >
              <source src="/videos/hero-video.mp4" type="video/mp4" />
            </video>
          </motion.div>

        </div>
      </motion.section>

      {/* ── 2. SCROLLYTELLING (500 vh) ───────────────────────── */}
      <div className="relative h-[500vh] w-full">
        <motion.div
          style={{ backgroundColor: stickyBg }}
          className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden"
        >
          {/* Decorative background word */}
          <motion.div
            style={{
              x: useTransform(smoothProgress, [0, 1], [120, -120]),
              opacity: useTransform(
                smoothProgress,
                [0.14, 0.45, 0.85],
                [0, 0.06, 0]
              ),
              color: useTransform(
                smoothProgress,
                [0.35, 0.45],
                ["#0A0A0A", "#FFFFFF"]
              ),
            }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
          >
            <h2 className="text-[28vw] font-bebas italic whitespace-nowrap">
              AETERNA POWER
            </h2>
          </motion.div>

          {/* Sticky bottle */}
          <div className="relative w-[65vw] h-[65vh] md:w-[420px] md:h-[700px] z-10">
            <motion.div
              style={{ opacity: lightOpacity }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <Image
                src="/images/static-bottle.png"
                alt="Botella Clara"
                fill
                className="object-contain"
                priority
              />
            </motion.div>
            <motion.div
              style={{ opacity: darkOpacity }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <Image
                src="/images/action-bottle.png"
                alt="Botella Oscura"
                fill
                className="object-contain"
              />
            </motion.div>
          </div>

          {/* Section 01 */}
          <ScrollText
            number="01"
            title="ORIGEN PURO"
            content="Extraída de fuentes subterráneas protegidas, manteniendo la esencia mineral original."
            progress={smoothProgress}
            inAt={0.14}
            peakAt={0.24}
            outAt={0.38}
            color={useTransform(
              smoothProgress,
              [0.35, 0.44],
              ["#0A0A0A", "#FFFFFF"]
            )}
            align="left"
          />

          {/* Section 02 */}
          <ScrollText
            number="02"
            title="ADN DE ALTO IMPACTO"
            content="Diseñada para los momentos que definen tu historia. Energía balanceada para el máximo rendimiento."
            progress={smoothProgress}
            inAt={0.33}
            peakAt={0.50}
            outAt={0.63}
            color="#FFFFFF"
            align="right"
          />

          {/* Section 03 */}
          <ScrollText
            number="03"
            title="ESTILO SUPREMO"
            content="Más que una bebida, es una declaración de intenciones. El complemento perfecto para un estilo de vida audaz."
            progress={smoothProgress}
            inAt={0.58}
            peakAt={0.75}
            outAt={0.88}
            color="#FFFFFF"
            align="left"
          />
        </motion.div>
      </div>

      {/* ── 3. FINAL CTA ─────────────────────────────────────── */}
      <section className="relative h-screen flex flex-col items-center justify-center bg-[#FF0000] overflow-hidden z-[80]">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-12 px-6"
        >
          <h2 className="text-8xl md:text-[12vw] font-bebas text-white italic tracking-tighter leading-[0.8] drop-shadow-2xl">
            DOMINA EL <br />
            <span className="text-[#0A0A0A] uppercase not-italic">MUNDO</span>
          </h2>
          <button className="px-20 py-8 bg-white text-[#FF0000] font-bebas text-4xl md:text-6xl tracking-widest shadow-2xl transition-all duration-300 hover:scale-110">
            COMPRAR AHORA
          </button>
        </motion.div>
      </section>
    </motion.main>
    </>
  );
}

// ── ScrollText Component ─────────────────────────────────────────────────────
interface ScrollTextProps {
  number: string;
  title: string;
  content: string;
  progress: ReturnType<typeof useSpring>;
  inAt: number;
  peakAt: number;
  outAt: number;
  color: any;
  align: "left" | "right";
}

function ScrollText({
  number,
  title,
  content,
  progress,
  inAt,
  peakAt,
  outAt,
  color,
  align,
}: ScrollTextProps) {
  const opacity = useTransform(
    progress,
    [inAt, peakAt, outAt],
    [0, 1, 0]
  );
  const y = useTransform(
    progress,
    [inAt, peakAt, outAt],
    [60, 0, -60]
  );

  return (
    <motion.div
      style={{ opacity, y, color }}
      className={cn(
        "absolute z-20 max-w-sm md:max-w-md px-8 md:px-0 flex flex-col gap-3",
        align === "left"
          ? "left-6 md:left-28 text-left"
          : "right-6 md:right-28 text-right"
      )}
    >
      <span className="text-2xl md:text-4xl font-bebas opacity-40 italic">
        /{number}
      </span>
      <h2 className="text-4xl md:text-7xl font-bebas leading-none tracking-tighter italic">
        {title}
      </h2>
      <p className="text-sm md:text-lg font-jakarta font-medium opacity-80 leading-relaxed">
        {content}
      </p>
    </motion.div>
  );
}
