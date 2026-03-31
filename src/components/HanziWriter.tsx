"use client";

import { useEffect, useRef, useCallback } from "react";
import HanziWriterLib from "hanzi-writer";

interface Props {
  char: string;
  size?: number;
  mode: "animate" | "quiz" | "static";
  onComplete?: () => void;
  strokeColor?: string;
  showOutline?: boolean;
}

/**
 * Wrapper around hanzi-writer library.
 * Provides stroke-order-correct animation + tracing quiz.
 * Data sourced from makemeahanzi (国家语委 standard stroke order).
 */
export default function HanziWriter({
  char,
  size = 200,
  mode,
  onComplete,
  strokeColor = "#1a1a2e",
  showOutline = true,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const writerRef = useRef<HanziWriterLib | null>(null);

  const initWriter = useCallback(() => {
    if (!containerRef.current) return;
    // Clear previous
    containerRef.current.innerHTML = "";
    writerRef.current = null;

    const writer = HanziWriterLib.create(containerRef.current, char, {
      width: size,
      height: size,
      padding: 10,
      strokeColor,
      outlineColor: "#ddd",
      radicalColor: strokeColor,
      showOutline,
      strokeAnimationSpeed: 1,
      delayBetweenStrokes: 300,
      drawingWidth: 8,
      showHintAfterMisses: 2,
      highlightOnComplete: true,
      highlightColor: "#22c55e",
      charDataLoader: (char: string) => {
        return fetch(
          `https://cdn.jsdelivr.net/npm/hanzi-writer-data@latest/${char}.json`,
        ).then((r) => r.json());
      },
    });

    writerRef.current = writer;

    if (mode === "animate") {
      writer.animateCharacter({
        onComplete: () => onComplete?.(),
      });
    } else if (mode === "quiz") {
      writer.quiz({
        onComplete: () => onComplete?.(),
      });
    }
  }, [char, size, mode, onComplete, strokeColor, showOutline]);

  useEffect(() => {
    initWriter();
    return () => {
      writerRef.current = null;
    };
  }, [initWriter]);

  const handleReplay = useCallback(() => {
    if (!writerRef.current) return;
    if (mode === "animate") {
      writerRef.current.animateCharacter({
        onComplete: () => onComplete?.(),
      });
    } else if (mode === "quiz") {
      writerRef.current.quiz({
        onComplete: () => onComplete?.(),
      });
    }
  }, [mode, onComplete]);

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        ref={containerRef}
        className="rounded-2xl bg-white shadow-lg border-4 border-amber-200"
        style={{ width: size, height: size }}
      />
      {mode !== "static" && (
        <button
          onClick={handleReplay}
          className="text-sm text-gray-400 hover:text-gray-600 transition-colors"
        >
          {mode === "animate" ? "🔄 再看一次" : "🔄 再试一次"}
        </button>
      )}
    </div>
  );
}
