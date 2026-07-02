import { env } from "../../config/env.js";

import { geminiProvider } from "./gemini.provider.js";
import { claudeProvider } from "./claude.provider.js";
import { ollamaProvider } from "./ollama.provider.js";

export const getAIProvider = () => {
  switch (env.AI_PROVIDER) {
    case "gemini":
      return geminiProvider;

    case "claude":
      return claudeProvider;

    case "ollama":
      return ollamaProvider;

    default:
      throw new Error(`Unsupported AI Provider: ${env.AI_PROVIDER}`);
  }
};