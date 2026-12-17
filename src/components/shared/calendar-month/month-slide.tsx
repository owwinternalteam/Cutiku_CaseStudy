"use client";

import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { type ReactNode, useState } from "react";
import { SMOOTH } from "@/lib/motion";

type MonthSlideProps = {
  /** Urutan bulan (tahun × 12 + bulan): naik = geser ke kiri, turun = geser ke kanan */
  monthIndex: number;
  children: ReactNode;
};

// Jarak geser grid saat ganti bulan
const OFFSET = "8%";

const VARIANTS = {
  enter: (direction: number) => ({ x: direction > 0 ? OFFSET : `-${OFFSET}`, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({ x: direction > 0 ? `-${OFFSET}` : OFFSET, opacity: 0 }),
};

/** Animasi geser grid kalender saat pindah bulan. Tidak beranimasi saat halaman pertama dibuka. */
export function MonthSlide({ monthIndex, children }: MonthSlideProps) {
  const [shown, setShown] = useState(monthIndex);
  const [direction, setDirection] = useState(0);
  if (monthIndex !== shown) {
    setDirection(monthIndex > shown ? 1 : -1);
    setShown(monthIndex);
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative overflow-hidden">
        <AnimatePresence initial={false} mode="popLayout" custom={direction}>
          <motion.div
            key={monthIndex}
            custom={direction}
            variants={VARIANTS}
            initial="enter"
            animate="center"
            exit="exit"
            transition={SMOOTH}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
