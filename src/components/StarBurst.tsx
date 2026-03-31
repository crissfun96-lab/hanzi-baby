"use client";

import { motion, AnimatePresence } from "framer-motion";

interface Props {
  show: boolean;
  count?: number;
  onDone?: () => void;
}

/** Animated star burst reward effect */
export default function StarBurst({ show, count = 3, onDone }: Props) {
  return (
    <AnimatePresence onExitComplete={onDone}>
      {show && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Background glow */}
          <motion.div
            className="absolute w-64 h-64 rounded-full bg-yellow-300/30 blur-3xl"
            initial={{ scale: 0 }}
            animate={{ scale: 2 }}
            exit={{ scale: 0 }}
            transition={{ duration: 0.6 }}
          />

          {/* Stars */}
          {Array.from({ length: count }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-5xl"
              initial={{ scale: 0, rotate: 0 }}
              animate={{
                scale: [0, 1.5, 1],
                rotate: [0, 360],
                x: [0, (i - 1) * 80],
                y: [0, -30 + Math.sin(i * 1.5) * 40],
              }}
              exit={{ scale: 0, y: -100, opacity: 0 }}
              transition={{
                duration: 0.6,
                delay: i * 0.15,
                type: "spring",
                stiffness: 200,
              }}
            >
              ⭐
            </motion.div>
          ))}

          {/* Text */}
          <motion.div
            className="absolute mt-24 text-2xl font-bold text-amber-500"
            initial={{ scale: 0, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0 }}
            transition={{ delay: 0.3, type: "spring" }}
          >
            棒极了！🎉
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
