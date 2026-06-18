import { createOpenAI } from "@ai-sdk/openai";
import { createAnthropic } from "@ai-sdk/anthropic";
import type { LanguageModel } from "ai";

/**
 * Returns the configured AI language model.
 *
 * Priority:
 *   1. OpenRouter  — if OPENROUTER_API_KEY is set (access many models via one key)
 *   2. Anthropic   — if ANTHROPIC_API_KEY is set
 *   3. OpenAI      — if OPENAI_API_KEY is set
 *
 * Throws a helpful error if no key is configured.
 */
export function getModel(): LanguageModel {
  const openrouterKey = process.env.OPENROUTER_API_KEY;
  const anthropicKey = process.env.ANTHROPIC_API_KEY;
  const openaiKey = process.env.OPENAI_API_KEY;

  if (openrouterKey) {
    const openrouter = createOpenAI({
      apiKey: openrouterKey,
      baseURL: "https://openrouter.ai/api/v1",
    });
    // Use .chat() so requests hit /chat/completions (OpenRouter does not
    // support the OpenAI Responses API that the default provider call uses).
    return openrouter.chat(
      // openrouter/free auto-selects a free model that supports the features
      // your request needs (e.g. structured outputs). Override with OPENROUTER_MODEL.
      process.env.OPENROUTER_MODEL ?? "openrouter/free"
    );
  }

  if (anthropicKey) {
    const anthropic = createAnthropic({ apiKey: anthropicKey });
    return anthropic(process.env.ANTHROPIC_MODEL ?? "claude-3-5-sonnet-20241022");
  }

  if (openaiKey) {
    const openai = createOpenAI({ apiKey: openaiKey });
    return openai(process.env.OPENAI_MODEL ?? "gpt-4o");
  }

  throw new Error(
    "No AI provider configured. Set OPENROUTER_API_KEY, ANTHROPIC_API_KEY, or OPENAI_API_KEY in .env.local — see .env.local.example."
  );
}

export function getProviderName(): string {
  if (process.env.OPENROUTER_API_KEY) return "OpenRouter";
  if (process.env.ANTHROPIC_API_KEY) return "Anthropic";
  if (process.env.OPENAI_API_KEY) return "OpenAI";
  return "none";
}
