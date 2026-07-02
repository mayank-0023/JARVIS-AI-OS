import { getAIProvider } from "./provider.factory.js";

export const askAI = async (message) => {
  const provider = getAIProvider();

  return await provider.generateResponse(message);
};