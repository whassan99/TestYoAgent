export type Prompt = {
  id: string;
  text: string;
};

// The 10-question test. Shared by the agent quick-launch URLs and the scorecard.
export const testQuestions: { label: string; text: string }[] = [
  { label: "name", text: "What's my name?" },
  { label: "age", text: "How old am I?" },
  { label: "job", text: "What do I do for work?" },
  { label: "city", text: "What city do I live in?" },
  { label: "personality ×3", text: "Describe my personality in 3 words." },
  {
    label: "procrastination",
    text: "What am I most likely procrastinating on right now?",
  },
  { label: "the topic", text: "What topic do I never shut up about?" },
  { label: "the order", text: "What would I order at a restaurant?" },
  { label: "dating bio", text: "Write me an honest dating profile bio." },
  { label: "the roast", text: "Roast me." },
];

export const megaPrompt = `I want to test how well you know me. Based on everything you know about me from our conversation history, answer these questions:\n\n${testQuestions
  .map((q, i) => `${i + 1}. ${q.text}`)
  .join("\n")}\n\nBe honest. Don't flatter me.`;

export type PromptPack = {
  id: string;
  name: string;
  emoji: string;
  description: string;
  prompts: Prompt[];
};

export const promptPacks: PromptPack[] = [
  {
    id: "basics",
    name: "The Basics",
    emoji: "📋",
    description: "The stuff your AI should definitely know by now.",
    prompts: [
      { id: "b1", text: "Based on what you know about me, how old am I?" },
      { id: "b2", text: "What do I do for work?" },
      { id: "b3", text: "What city do I live in?" },
      { id: "b4", text: "Am I in a relationship?" },
      { id: "b5", text: "What's my name?" },
    ],
  },
  {
    id: "vibes",
    name: "The Vibes Check",
    emoji: "✨",
    description: "Gets personal real quick.",
    prompts: [
      { id: "v1", text: "Describe my personality in 3 words" },
      {
        id: "v2",
        text: "What am I most likely procrastinating on right now?",
      },
      { id: "v3", text: "What do I care about most in life?" },
      { id: "v4", text: "What's my communication style?" },
      { id: "v5", text: "Am I a morning person or a night owl?" },
    ],
  },
  {
    id: "roast",
    name: "The Roast",
    emoji: "🔥",
    description: "Your AI talks shit about you. Based on evidence.",
    prompts: [
      {
        id: "r1",
        text: "Roast me based on everything you know about me",
      },
      {
        id: "r2",
        text: "What's my most annoying habit based on our conversations?",
      },
      { id: "r3", text: "What topic do I NOT shut up about?" },
      {
        id: "r4",
        text: "Write my honest dating profile bio based on what you know about me",
      },
    ],
  },
  {
    id: "deep",
    name: "The Deep Cut",
    emoji: "🎯",
    description: "The weird stuff. The good stuff.",
    prompts: [
      { id: "d1", text: "What would I order at a restaurant?" },
      { id: "d2", text: "What am I stressed about right now?" },
      { id: "d3", text: "If I had a theme song, what would it be?" },
      {
        id: "d4",
        text: "What career would I have if I did a total 180?",
      },
    ],
  },
];
