/**
 * 汉字宝贝 — Progress Tracking
 * Stores per-child learning progress in localStorage.
 * Uses spaced repetition intervals for review scheduling.
 */

export interface ChildProfile {
  name: string;
  age: 2 | 3 | 4 | 5;
  avatar: string;
  createdAt: string;
}

export interface CharProgress {
  char: string;
  seen: number;       // times character was shown
  correct: number;    // times correctly identified in quiz
  traced: number;     // times stroke tracing completed
  lastSeen: string;   // ISO date
  mastery: 0 | 1 | 2 | 3 | 4; // 0=new, 1=seen, 2=recognized, 3=practiced, 4=mastered
}

export interface GameState {
  profile: ChildProfile;
  progress: Record<string, CharProgress>;
  currentTheme: string;
  totalStars: number;
  sessionsCompleted: number;
  lastSession: string;
}

const STORAGE_KEY = "hanzi_baby_state";

export function loadState(): GameState | null {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

export function saveState(state: GameState): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function createNewState(profile: ChildProfile): GameState {
  return {
    profile,
    progress: {},
    currentTheme: "nature",
    totalStars: 0,
    sessionsCompleted: 0,
    lastSession: new Date().toISOString(),
  };
}

export function getCharProgress(state: GameState, char: string): CharProgress {
  return (
    state.progress[char] ?? {
      char,
      seen: 0,
      correct: 0,
      traced: 0,
      lastSeen: "",
      mastery: 0,
    }
  );
}

export function updateCharProgress(
  state: GameState,
  char: string,
  update: Partial<CharProgress>,
): GameState {
  const existing = getCharProgress(state, char);
  return {
    ...state,
    progress: {
      ...state.progress,
      [char]: { ...existing, ...update, lastSeen: new Date().toISOString() },
    },
  };
}

export function addStars(state: GameState, count: number): GameState {
  return { ...state, totalStars: state.totalStars + count };
}

export function getMasteredCount(state: GameState): number {
  return Object.values(state.progress).filter((p) => p.mastery >= 3).length;
}

export function getNextReviewChars(state: GameState, limit: number = 5): string[] {
  const now = Date.now();
  return Object.values(state.progress)
    .filter((p) => p.mastery > 0 && p.mastery < 4)
    .sort((a, b) => {
      // Prioritize chars not seen recently
      const aAge = now - new Date(a.lastSeen).getTime();
      const bAge = now - new Date(b.lastSeen).getTime();
      return bAge - aAge;
    })
    .slice(0, limit)
    .map((p) => p.char);
}

const AVATARS = ["🐼", "🐰", "🐱", "🐶", "🦊", "🐻", "🐨", "🦁", "🐯", "🐸"];

export function getRandomAvatar(): string {
  return AVATARS[Math.floor(Math.random() * AVATARS.length)];
}
