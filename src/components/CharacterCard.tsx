"use client";

import { motion } from "framer-motion";
import type { CharacterData } from "@/lib/characters";
import { speakChinese, playTapSound } from "@/lib/audio";

interface Props {
  character: CharacterData;
  onClick?: (char: CharacterData) => void;
  mastery?: number;
  size?: "sm" | "md" | "lg";
}

const MASTERY_COLORS = [
  "border-gray-200 bg-white",         // 0: new
  "border-blue-200 bg-blue-50",       // 1: seen
  "border-amber-200 bg-amber-50",     // 2: recognized
  "border-green-200 bg-green-50",     // 3: practiced
  "border-yellow-300 bg-yellow-50",   // 4: mastered
];

const MASTERY_STARS = ["", "⭐", "⭐⭐", "⭐⭐⭐", "🌟🌟🌟"];

const SIZES = {
  sm: { box: "w-20 h-20", char: "text-3xl" },
  md: { box: "w-28 h-28", char: "text-5xl" },
  lg: { box: "w-36 h-36", char: "text-6xl" },
};

export default function CharacterCard({
  character,
  onClick,
  mastery = 0,
  size = "md",
}: Props) {
  const handleClick = () => {
    playTapSound();
    speakChinese(character.char);
    onClick?.(character);
  };

  const s = SIZES[size];

  return (
    <motion.button
      onClick={handleClick}
      whileTap={{ scale: 0.92 }}
      whileHover={{ scale: 1.05 }}
      className={`
        ${s.box} rounded-2xl border-4 ${MASTERY_COLORS[mastery]}
        flex flex-col items-center justify-center gap-1
        shadow-md active:shadow-sm transition-shadow
        cursor-pointer select-none
      `}
    >
      <span className={`${s.char} font-bold text-gray-800 leading-none`}>
        {character.char}
      </span>
      {size !== "sm" && (
        <span className="text-xs text-gray-400">{character.pinyin}</span>
      )}
      {mastery > 0 && (
        <span className="text-[10px] leading-none">{MASTERY_STARS[mastery]}</span>
      )}
    </motion.button>
  );
}
