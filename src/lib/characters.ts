/**
 * 汉字宝贝 — Character Data
 * 36 pictographic starter characters organized by theme.
 * Stroke data comes from hanzi-writer (makemeahanzi, verified against 国家语委 standards).
 * Pinyin tones use tone marks (not numbers).
 */

export interface CharacterData {
  char: string;
  pinyin: string;
  meaning: string;
  meaningCN: string;
  pictograph: string; // description of the pictographic origin
  theme: string;
  difficulty: 1 | 2 | 3; // 1=age 2-3, 2=age 3-4, 3=age 4-5
  strokeCount: number;
}

export const THEMES = [
  { id: "nature", label: "自然", labelEN: "Nature", emoji: "🌿", color: "#22c55e" },
  { id: "body", label: "身体", labelEN: "Body", emoji: "🧒", color: "#3b82f6" },
  { id: "animals", label: "动物", labelEN: "Animals", emoji: "🐾", color: "#f59e0b" },
  { id: "objects", label: "物品", labelEN: "Objects", emoji: "🏠", color: "#ef4444" },
  { id: "numbers", label: "数字", labelEN: "Numbers", emoji: "🔢", color: "#8b5cf6" },
  { id: "actions", label: "动作", labelEN: "Actions", emoji: "🏃", color: "#ec4899" },
] as const;

export const CHARACTERS: CharacterData[] = [
  // ── Nature (自然) ──
  { char: "日", pinyin: "rì", meaning: "Sun / Day", meaningCN: "太阳", pictograph: "An ancient drawing of the sun — a circle with a dot inside became 日", theme: "nature", difficulty: 1, strokeCount: 4 },
  { char: "月", pinyin: "yuè", meaning: "Moon / Month", meaningCN: "月亮", pictograph: "A crescent moon shape became the character 月", theme: "nature", difficulty: 1, strokeCount: 4 },
  { char: "山", pinyin: "shān", meaning: "Mountain", meaningCN: "山", pictograph: "Three mountain peaks — the tallest in the middle", theme: "nature", difficulty: 1, strokeCount: 3 },
  { char: "水", pinyin: "shuǐ", meaning: "Water", meaningCN: "水", pictograph: "Flowing water — the middle line is the stream, sides are splashing drops", theme: "nature", difficulty: 1, strokeCount: 4 },
  { char: "火", pinyin: "huǒ", meaning: "Fire", meaningCN: "火", pictograph: "Flames rising up — the strokes show fire dancing", theme: "nature", difficulty: 1, strokeCount: 4 },
  { char: "雨", pinyin: "yǔ", meaning: "Rain", meaningCN: "下雨", pictograph: "Raindrops falling from a cloud — the top is the sky, dots are rain", theme: "nature", difficulty: 2, strokeCount: 8 },
  { char: "土", pinyin: "tǔ", meaning: "Earth / Soil", meaningCN: "泥土", pictograph: "A mound of earth on the ground — the cross shows layers of soil", theme: "nature", difficulty: 1, strokeCount: 3 },
  { char: "石", pinyin: "shí", meaning: "Stone / Rock", meaningCN: "石头", pictograph: "A cliff with a rock at the bottom", theme: "nature", difficulty: 2, strokeCount: 5 },
  { char: "田", pinyin: "tián", meaning: "Field", meaningCN: "田地", pictograph: "A rice paddy divided into four sections", theme: "nature", difficulty: 1, strokeCount: 5 },
  { char: "木", pinyin: "mù", meaning: "Tree / Wood", meaningCN: "树木", pictograph: "A tree with branches above and roots below", theme: "nature", difficulty: 1, strokeCount: 4 },

  // ── Body (身体) ──
  { char: "口", pinyin: "kǒu", meaning: "Mouth", meaningCN: "嘴巴", pictograph: "An open mouth — simple square shape", theme: "body", difficulty: 1, strokeCount: 3 },
  { char: "目", pinyin: "mù", meaning: "Eye", meaningCN: "眼睛", pictograph: "An eye turned sideways — the lines inside are the iris", theme: "body", difficulty: 1, strokeCount: 5 },
  { char: "耳", pinyin: "ěr", meaning: "Ear", meaningCN: "耳朵", pictograph: "The shape of a human ear", theme: "body", difficulty: 2, strokeCount: 6 },
  { char: "手", pinyin: "shǒu", meaning: "Hand", meaningCN: "手", pictograph: "Five fingers on a hand — the strokes show fingers spread out", theme: "body", difficulty: 2, strokeCount: 4 },
  { char: "足", pinyin: "zú", meaning: "Foot", meaningCN: "脚", pictograph: "A foot with a leg — top is the knee, bottom is the foot", theme: "body", difficulty: 2, strokeCount: 7 },
  { char: "人", pinyin: "rén", meaning: "Person", meaningCN: "人", pictograph: "A person walking — two strokes show two legs in motion", theme: "body", difficulty: 1, strokeCount: 2 },

  // ── Animals (动物) ──
  { char: "马", pinyin: "mǎ", meaning: "Horse", meaningCN: "马", pictograph: "A galloping horse — the dots are the mane flowing", theme: "animals", difficulty: 2, strokeCount: 3 },
  { char: "牛", pinyin: "niú", meaning: "Cow / Ox", meaningCN: "牛", pictograph: "A cow's face with two horns on top", theme: "animals", difficulty: 1, strokeCount: 4 },
  { char: "羊", pinyin: "yáng", meaning: "Sheep", meaningCN: "羊", pictograph: "A sheep's face with curly horns — the top shows the horns", theme: "animals", difficulty: 2, strokeCount: 6 },
  { char: "鱼", pinyin: "yú", meaning: "Fish", meaningCN: "鱼", pictograph: "A fish swimming — head on top, tail at the bottom", theme: "animals", difficulty: 2, strokeCount: 8 },
  { char: "鸟", pinyin: "niǎo", meaning: "Bird", meaningCN: "鸟", pictograph: "A bird perched — the dot is the eye, strokes are wings and tail", theme: "animals", difficulty: 3, strokeCount: 5 },
  { char: "虫", pinyin: "chóng", meaning: "Insect / Bug", meaningCN: "虫子", pictograph: "A worm or caterpillar crawling", theme: "animals", difficulty: 2, strokeCount: 6 },

  // ── Objects (物品) ──
  { char: "门", pinyin: "mén", meaning: "Door / Gate", meaningCN: "门", pictograph: "Two doors of a gate — the old character showed two swinging doors", theme: "objects", difficulty: 1, strokeCount: 3 },
  { char: "车", pinyin: "chē", meaning: "Car / Vehicle", meaningCN: "车", pictograph: "An ancient chariot seen from above — wheels and axle", theme: "objects", difficulty: 2, strokeCount: 4 },
  { char: "刀", pinyin: "dāo", meaning: "Knife", meaningCN: "刀", pictograph: "The shape of a knife blade with a handle", theme: "objects", difficulty: 1, strokeCount: 2 },
  { char: "瓜", pinyin: "guā", meaning: "Melon", meaningCN: "瓜", pictograph: "A melon hanging on a vine — the strokes show the vine and fruit", theme: "objects", difficulty: 3, strokeCount: 5 },

  // ── Numbers (数字) ──
  { char: "一", pinyin: "yī", meaning: "One", meaningCN: "一", pictograph: "One horizontal line = one", theme: "numbers", difficulty: 1, strokeCount: 1 },
  { char: "二", pinyin: "èr", meaning: "Two", meaningCN: "二", pictograph: "Two horizontal lines = two", theme: "numbers", difficulty: 1, strokeCount: 2 },
  { char: "三", pinyin: "sān", meaning: "Three", meaningCN: "三", pictograph: "Three horizontal lines = three", theme: "numbers", difficulty: 1, strokeCount: 3 },
  { char: "十", pinyin: "shí", meaning: "Ten", meaningCN: "十", pictograph: "A cross shape — originally a knot on a counting rope marking ten", theme: "numbers", difficulty: 1, strokeCount: 2 },

  // ── Actions / Concepts (动作) ──
  { char: "大", pinyin: "dà", meaning: "Big", meaningCN: "大", pictograph: "A person with arms stretched wide — as big as possible!", theme: "actions", difficulty: 1, strokeCount: 3 },
  { char: "小", pinyin: "xiǎo", meaning: "Small", meaningCN: "小", pictograph: "Something being divided into tiny pieces", theme: "actions", difficulty: 1, strokeCount: 3 },
  { char: "上", pinyin: "shàng", meaning: "Up / Above", meaningCN: "上面", pictograph: "A line pointing upward from a base", theme: "actions", difficulty: 1, strokeCount: 3 },
  { char: "下", pinyin: "xià", meaning: "Down / Below", meaningCN: "下面", pictograph: "A line pointing downward from a base", theme: "actions", difficulty: 1, strokeCount: 3 },
  { char: "中", pinyin: "zhōng", meaning: "Middle / Center", meaningCN: "中间", pictograph: "An arrow hitting the center of a target", theme: "actions", difficulty: 1, strokeCount: 4 },
  { char: "天", pinyin: "tiān", meaning: "Sky / Day", meaningCN: "天空", pictograph: "The sky above a person — 一 (one/sky) + 大 (big/person)", theme: "actions", difficulty: 1, strokeCount: 4 },
];

// Characters sorted by difficulty for progressive learning
export const LEVEL_1_CHARS = CHARACTERS.filter((c) => c.difficulty === 1); // 20 chars, age 2-3
export const LEVEL_2_CHARS = CHARACTERS.filter((c) => c.difficulty <= 2);  // 32 chars, age 3-4
export const LEVEL_3_CHARS = CHARACTERS;                                    // all 36, age 4-5
