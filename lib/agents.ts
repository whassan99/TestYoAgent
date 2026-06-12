export type Agent = {
  id: string;
  name: string;
  url: string;
  color: string;
  icon: string;
};

import { megaPrompt } from "./prompts";

const starterPrompt = encodeURIComponent(megaPrompt);

export const agents: Agent[] = [
  {
    id: "chatgpt",
    name: "ChatGPT",
    url: `https://chatgpt.com/?q=${starterPrompt}`,
    color: "#10a37f",
    icon: "chatgpt",
  },
  {
    id: "claude",
    name: "Claude",
    url: `https://claude.ai/new?q=${starterPrompt}`,
    color: "#d97757",
    icon: "claude",
  },
  {
    // Gemini has no URL prompt prefill — plain link.
    id: "gemini",
    name: "Gemini",
    url: "https://gemini.google.com/app",
    color: "#4285f4",
    icon: "gemini",
  },
  {
    id: "grok",
    name: "Grok",
    url: `https://grok.com/?q=${starterPrompt}`,
    color: "#e7e7e7",
    icon: "grok",
  },
];
