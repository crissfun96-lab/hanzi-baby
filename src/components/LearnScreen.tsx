"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import HanziWriter from "./HanziWriter";
import StarBurst from "./StarBurst";
import type { CharacterData } from "@/lib/characters";
import { speakChinese, playRewardSound, playStarSound, playTapSound } from "@/lib/audio";
import type { GameState } from "@/lib/progress";
import { updateCharProgress, getCharProgress, addStars, saveState } from "@/lib/progress";

type Phase = "discover" | "recognize" | "trace" | "complete";

interface Props {
  character: CharacterData;
  allChars: CharacterData[];
  gameState: GameState;
  onStateChange: (s: GameState) => void;
  onBack: () => void;
  onNext: () => void;
}

export default function LearnScreen({
  character,
  allChars,
  gameState,
  onStateChange,
  onBack,
  onNext,
}: Props) {
  const [phase, setPhase] = useState<Phase>("discover");
  const [showStars, setShowStars] = useState(false);
  const [quizOptions, setQuizOptions] = useState<CharacterData[]>([]);
  const [quizAnswer, setQuizAnswer] = useState<string | null>(null);

  const progress = getCharProgress(gameState, character.char);

  // Generate quiz options (correct + 2 distractors)
  const generateQuiz = useCallback(() => {
    const others = allChars
      .filter((c) => c.char !== character.char)
      .sort(() => Math.random() - 0.5)
      .slice(0, 2);
    const options = [character, ...others].sort(() => Math.random() - 0.5);
    setQuizOptions(options);
    setQuizAnswer(null);
  }, [character, allChars]);

  // Phase transitions
  const handleDiscoverComplete = useCallback(() => {
    const updated = updateCharProgress(gameState, character.char, {
      seen: progress.seen + 1,
      mastery: Math.max(progress.mastery, 1) as 0 | 1 | 2 | 3 | 4,
    });
    onStateChange(updated);
    saveState(updated);

    // Auto-advance after 1s
    setTimeout(() => {
      generateQuiz();
      setPhase("recognize");
    }, 1000);
  }, [gameState, character, progress, onStateChange, generateQuiz]);

  const handleQuizSelect = useCallback(
    (selected: CharacterData) => {
      playTapSound();
      setQuizAnswer(selected.char);

      if (selected.char === character.char) {
        // Correct!
        speakChinese(character.char);
        playRewardSound();
        const updated = updateCharProgress(gameState, character.char, {
          correct: progress.correct + 1,
          mastery: Math.max(progress.mastery, 2) as 0 | 1 | 2 | 3 | 4,
        });
        onStateChange(updated);
        saveState(updated);

        setTimeout(() => setPhase("trace"), 1200);
      } else {
        // Wrong — highlight correct, let them try again
        setTimeout(() => {
          speakChinese(character.char, 0.6);
          setQuizAnswer(null);
        }, 1000);
      }
    },
    [character, gameState, progress, onStateChange],
  );

  const handleTraceComplete = useCallback(() => {
    playStarSound();
    const updated = addStars(
      updateCharProgress(gameState, character.char, {
        traced: progress.traced + 1,
        mastery: Math.max(progress.mastery, 3) as 0 | 1 | 2 | 3 | 4,
      }),
      3,
    );
    onStateChange(updated);
    saveState(updated);
    setShowStars(true);

    setTimeout(() => {
      setShowStars(false);
      setPhase("complete");
    }, 1500);
  }, [gameState, character, progress, onStateChange]);

  return (
    <div className="min-h-dvh bg-gradient-to-b from-sky-100 to-sky-50 flex flex-col items-center px-4 pt-6 pb-24 relative">
      {/* Header */}
      <div className="w-full max-w-md flex items-center justify-between mb-4">
        <button
          onClick={onBack}
          className="w-12 h-12 rounded-full bg-white shadow flex items-center justify-center text-xl"
        >
          ←
        </button>
        <div className="flex items-center gap-2">
          <span className="text-xl">⭐</span>
          <span className="font-bold text-amber-600">{gameState.totalStars}</span>
        </div>
      </div>

      {/* Phase indicator */}
      <div className="flex gap-2 mb-6">
        {(["discover", "recognize", "trace", "complete"] as Phase[]).map((p, i) => (
          <div
            key={p}
            className={`w-14 h-2 rounded-full transition-colors ${
              i <= ["discover", "recognize", "trace", "complete"].indexOf(phase)
                ? "bg-green-400"
                : "bg-gray-200"
            }`}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* ── PHASE 1: Discover ── */}
        {phase === "discover" && (
          <motion.div
            key="discover"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            className="flex flex-col items-center gap-6 w-full max-w-md"
          >
            <h2 className="text-lg font-semibold text-gray-600">认一认 Discover</h2>

            {/* Pictograph description */}
            <motion.div
              className="bg-white rounded-2xl p-5 shadow-md w-full text-center"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
            >
              <p className="text-sm text-gray-500 mb-3">{character.pictograph}</p>
            </motion.div>

            {/* Character with stroke animation */}
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3, type: "spring" }}
              onClick={() => speakChinese(character.char)}
            >
              <HanziWriter
                char={character.char}
                size={220}
                mode="animate"
                onComplete={handleDiscoverComplete}
              />
            </motion.div>

            {/* Pinyin + meaning */}
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-700">{character.pinyin}</p>
              <p className="text-sm text-gray-400 mt-1">
                {character.meaningCN} · {character.meaning}
              </p>
            </div>

            <button
              onClick={() => speakChinese(character.char)}
              className="w-16 h-16 rounded-full bg-blue-500 text-white text-2xl shadow-lg active:scale-95 transition-transform"
            >
              🔊
            </button>
          </motion.div>
        )}

        {/* ── PHASE 2: Recognize ── */}
        {phase === "recognize" && (
          <motion.div
            key="recognize"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            className="flex flex-col items-center gap-6 w-full max-w-md"
          >
            <h2 className="text-lg font-semibold text-gray-600">找一找 Find It</h2>

            <motion.button
              onClick={() => speakChinese(character.char)}
              className="bg-white rounded-2xl px-8 py-4 shadow-md text-center"
              whileTap={{ scale: 0.95 }}
            >
              <p className="text-sm text-gray-400 mb-1">找到这个字</p>
              <p className="text-3xl font-bold text-blue-600">{character.meaning}</p>
              <p className="text-sm text-gray-400 mt-1">{character.meaningCN}</p>
              <p className="text-xl mt-2">🔊 点击听发音</p>
            </motion.button>

            <div className="grid grid-cols-3 gap-4 mt-4">
              {quizOptions.map((opt) => {
                const isCorrect = opt.char === character.char;
                const isSelected = quizAnswer === opt.char;
                const bg = isSelected
                  ? isCorrect
                    ? "bg-green-100 border-green-400"
                    : "bg-red-100 border-red-400"
                  : quizAnswer && isCorrect
                    ? "bg-green-100 border-green-400 animate-pulse"
                    : "bg-white border-gray-200";

                return (
                  <motion.button
                    key={opt.char}
                    onClick={() => !quizAnswer && handleQuizSelect(opt)}
                    whileTap={{ scale: 0.9 }}
                    className={`w-24 h-24 rounded-2xl border-4 ${bg} flex items-center justify-center shadow-md`}
                  >
                    <span className="text-5xl font-bold text-gray-800">{opt.char}</span>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* ── PHASE 3: Trace ── */}
        {phase === "trace" && (
          <motion.div
            key="trace"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            className="flex flex-col items-center gap-6 w-full max-w-md"
          >
            <h2 className="text-lg font-semibold text-gray-600">写一写 Trace It</h2>

            <p className="text-sm text-gray-400">用手指跟着笔顺写 · Follow the strokes</p>

            <HanziWriter
              char={character.char}
              size={260}
              mode="quiz"
              onComplete={handleTraceComplete}
            />

            <div className="text-center">
              <p className="text-xl font-bold text-gray-700">
                {character.char} · {character.pinyin}
              </p>
              <p className="text-xs text-gray-400">{character.strokeCount} 笔 strokes</p>
            </div>
          </motion.div>
        )}

        {/* ── PHASE 4: Complete ── */}
        {phase === "complete" && (
          <motion.div
            key="complete"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center gap-6 w-full max-w-md mt-8"
          >
            <motion.div
              className="text-8xl"
              animate={{ rotate: [0, -10, 10, -10, 0] }}
              transition={{ duration: 0.5 }}
            >
              🎉
            </motion.div>

            <div className="bg-white rounded-2xl p-6 shadow-lg text-center w-full">
              <p className="text-6xl font-bold text-gray-800 mb-2">{character.char}</p>
              <p className="text-xl text-gray-600">{character.pinyin}</p>
              <p className="text-sm text-gray-400 mt-1">
                {character.meaningCN} · {character.meaning}
              </p>
              <div className="mt-4 text-2xl">⭐⭐⭐</div>
              <p className="text-sm text-green-600 font-medium mt-2">+3 Stars!</p>
            </div>

            <div className="flex gap-4 mt-4">
              <button
                onClick={() => {
                  setPhase("discover");
                  speakChinese(character.char);
                }}
                className="px-6 py-3 rounded-xl bg-gray-100 text-gray-600 font-medium shadow"
              >
                🔄 再学一次
              </button>
              <button
                onClick={onNext}
                className="px-8 py-3 rounded-xl bg-green-500 text-white font-bold shadow-lg active:scale-95 transition-transform"
              >
                下一个 →
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <StarBurst show={showStars} count={3} />
    </div>
  );
}
