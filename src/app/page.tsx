"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { THEMES, LEVEL_1_CHARS, LEVEL_2_CHARS, LEVEL_3_CHARS } from "@/lib/characters";
import type { CharacterData } from "@/lib/characters";
import {
  loadState, saveState, createNewState, getMasteredCount,
  getCharProgress, getRandomAvatar,
} from "@/lib/progress";
import type { GameState, ChildProfile } from "@/lib/progress";
import { initAudio, speakChinese, playTapSound } from "@/lib/audio";
import CharacterCard from "@/components/CharacterCard";
import LearnScreen from "@/components/LearnScreen";

type Screen = "setup" | "home" | "theme" | "learn";

export default function HomePage() {
  const [screen, setScreen] = useState<Screen>("setup");
  const [gameState, setGameState] = useState<GameState | null>(null);
  const [selectedTheme, setSelectedTheme] = useState<string>("");
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [themeChars, setThemeChars] = useState<CharacterData[]>([]);

  // Setup form
  const [name, setName] = useState("");
  const [age, setAge] = useState<2 | 3 | 4 | 5>(3);

  // Load saved state
  useEffect(() => {
    const saved = loadState();
    if (saved) {
      setGameState(saved);
      setScreen("home");
    }
  }, []);

  // Init audio on first interaction
  useEffect(() => {
    const handler = () => {
      initAudio();
      document.removeEventListener("click", handler);
    };
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  const getCharsForAge = useCallback((a: number): CharacterData[] => {
    if (a <= 2) return LEVEL_1_CHARS;
    if (a <= 3) return LEVEL_2_CHARS;
    return LEVEL_3_CHARS;
  }, []);

  const handleSetup = useCallback(() => {
    if (!name.trim()) return;
    playTapSound();
    const profile: ChildProfile = {
      name: name.trim(),
      age,
      avatar: getRandomAvatar(),
      createdAt: new Date().toISOString(),
    };
    const state = createNewState(profile);
    setGameState(state);
    saveState(state);
    setScreen("home");
  }, [name, age]);

  const handleSelectTheme = useCallback(
    (themeId: string) => {
      if (!gameState) return;
      playTapSound();
      const chars = getCharsForAge(gameState.profile.age).filter((c) => c.theme === themeId);
      setThemeChars(chars);
      setSelectedTheme(themeId);
      setCurrentCharIndex(0);
      setScreen("theme");
    },
    [gameState, getCharsForAge],
  );

  const handleStartLearn = useCallback(
    (charIndex: number) => {
      playTapSound();
      setCurrentCharIndex(charIndex);
      setScreen("learn");
      speakChinese(themeChars[charIndex]?.char ?? "");
    },
    [themeChars],
  );

  const handleNextChar = useCallback(() => {
    const nextIndex = currentCharIndex + 1;
    if (nextIndex < themeChars.length) {
      setCurrentCharIndex(nextIndex);
      speakChinese(themeChars[nextIndex].char);
    } else {
      setScreen("theme");
    }
  }, [currentCharIndex, themeChars]);

  const handleResetProfile = useCallback(() => {
    localStorage.removeItem("hanzi_baby_state");
    setGameState(null);
    setScreen("setup");
    setName("");
  }, []);

  if (!gameState && screen !== "setup") return null;

  return (
    <div className="min-h-dvh">
      <AnimatePresence mode="wait">
        {/* ── SETUP SCREEN ── */}
        {screen === "setup" && (
          <motion.div
            key="setup"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-dvh bg-gradient-to-b from-amber-50 to-orange-50 flex flex-col items-center justify-center px-6 gap-8"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.2 }}
              className="text-7xl"
            >
              📚
            </motion.div>

            <div className="text-center">
              <h1 className="text-3xl font-bold text-gray-800">汉字宝贝</h1>
              <p className="text-sm text-gray-500 mt-1">HanZi Baby — Learn Chinese Characters</p>
            </div>

            <div className="w-full max-w-xs space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-600 mb-1 block">
                  宝贝的名字 Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. 小明"
                  className="w-full px-4 py-3 rounded-xl border-2 border-amber-200 text-lg focus:border-amber-400 focus:outline-none bg-white"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-600 mb-2 block">
                  年龄 Age
                </label>
                <div className="flex gap-3">
                  {([2, 3, 4, 5] as const).map((a) => (
                    <button
                      key={a}
                      onClick={() => setAge(a)}
                      className={`flex-1 py-3 rounded-xl text-xl font-bold transition-colors ${
                        age === a
                          ? "bg-amber-400 text-white shadow-md"
                          : "bg-white text-gray-600 border-2 border-gray-200"
                      }`}
                    >
                      {a}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleSetup}
                disabled={!name.trim()}
                className="w-full py-4 rounded-xl bg-green-500 text-white text-xl font-bold shadow-lg disabled:opacity-50 active:scale-95 transition-transform mt-4"
              >
                开始学习 Start! 🚀
              </button>
            </div>
          </motion.div>
        )}

        {/* ── HOME SCREEN ── */}
        {screen === "home" && gameState && (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-dvh bg-gradient-to-b from-sky-50 to-blue-50 px-4 pt-6 pb-24"
          >
            {/* Profile header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-full bg-amber-100 flex items-center justify-center text-3xl shadow">
                  {gameState.profile.avatar}
                </div>
                <div>
                  <p className="font-bold text-gray-800 text-lg">{gameState.profile.name}</p>
                  <p className="text-xs text-gray-400">{gameState.profile.age}岁 · {getMasteredCount(gameState)} 字已学</p>
                </div>
              </div>
              <div className="flex items-center gap-1 bg-amber-100 px-3 py-1.5 rounded-full">
                <span className="text-lg">⭐</span>
                <span className="font-bold text-amber-700">{gameState.totalStars}</span>
              </div>
            </div>

            {/* Theme grid */}
            <h2 className="text-lg font-bold text-gray-700 mb-4">选择主题 Choose a Theme</h2>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {THEMES.map((theme) => {
                const themeCharCount = getCharsForAge(gameState.profile.age).filter(
                  (c) => c.theme === theme.id,
                ).length;
                const masteredInTheme = getCharsForAge(gameState.profile.age)
                  .filter((c) => c.theme === theme.id)
                  .filter((c) => getCharProgress(gameState, c.char).mastery >= 3).length;

                if (themeCharCount === 0) return null;

                return (
                  <motion.button
                    key={theme.id}
                    onClick={() => handleSelectTheme(theme.id)}
                    whileTap={{ scale: 0.95 }}
                    className="bg-white rounded-2xl p-5 shadow-md border-2 text-left"
                    style={{ borderColor: theme.color + "40" }}
                  >
                    <div className="text-3xl mb-2">{theme.emoji}</div>
                    <p className="font-bold text-gray-800">{theme.label}</p>
                    <p className="text-xs text-gray-400">{theme.labelEN}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${themeCharCount > 0 ? (masteredInTheme / themeCharCount) * 100 : 0}%`,
                            backgroundColor: theme.color,
                          }}
                        />
                      </div>
                      <span className="text-xs text-gray-400">{masteredInTheme}/{themeCharCount}</span>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* All characters preview */}
            <h2 className="text-lg font-bold text-gray-700 mb-3">
              全部汉字 All Characters ({getCharsForAge(gameState.profile.age).length})
            </h2>
            <div className="flex flex-wrap gap-2">
              {getCharsForAge(gameState.profile.age).map((c) => (
                <CharacterCard
                  key={c.char}
                  character={c}
                  size="sm"
                  mastery={getCharProgress(gameState, c.char).mastery}
                  onClick={() => {
                    const chars = getCharsForAge(gameState.profile.age);
                    setThemeChars(chars);
                    const idx = chars.findIndex((ch) => ch.char === c.char);
                    handleStartLearn(idx >= 0 ? idx : 0);
                  }}
                />
              ))}
            </div>

            {/* Reset */}
            <div className="mt-8 text-center">
              <button
                onClick={handleResetProfile}
                className="text-xs text-gray-300 hover:text-red-400 transition-colors"
              >
                重置进度 Reset Profile
              </button>
            </div>
          </motion.div>
        )}

        {/* ── THEME SCREEN ── */}
        {screen === "theme" && gameState && (
          <motion.div
            key="theme"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="min-h-dvh bg-gradient-to-b from-green-50 to-emerald-50 px-4 pt-6 pb-24"
          >
            <div className="flex items-center gap-3 mb-6">
              <button
                onClick={() => setScreen("home")}
                className="w-12 h-12 rounded-full bg-white shadow flex items-center justify-center text-xl"
              >
                ←
              </button>
              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  {THEMES.find((t) => t.id === selectedTheme)?.emoji}{" "}
                  {THEMES.find((t) => t.id === selectedTheme)?.label}
                </h2>
                <p className="text-xs text-gray-400">
                  {themeChars.length} characters
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {themeChars.map((c, idx) => (
                <motion.div
                  key={c.char}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <CharacterCard
                    character={c}
                    size="md"
                    mastery={getCharProgress(gameState, c.char).mastery}
                    onClick={() => handleStartLearn(idx)}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* ── LEARN SCREEN ── */}
        {screen === "learn" && gameState && themeChars[currentCharIndex] && (
          <motion.div
            key={`learn-${themeChars[currentCharIndex].char}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <LearnScreen
              character={themeChars[currentCharIndex]}
              allChars={getCharsForAge(gameState.profile.age)}
              gameState={gameState}
              onStateChange={setGameState}
              onBack={() => setScreen("theme")}
              onNext={handleNextChar}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
