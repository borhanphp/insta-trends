import { streamObject } from "ai";
import { viralBriefSchema } from "@/lib/schema";
import { getModel } from "@/lib/ai";
import { buildPrompt } from "@/lib/prompts";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(req: Request) {
  let niche: string;
  try {
    const body = await req.json();
    niche = typeof body.niche === "string" ? body.niche : "";
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!niche.trim()) {
    return Response.json({ error: "A niche is required." }, { status: 400 });
  }

  try {
    const result = streamObject({
      model: getModel(),
      schema: viralBriefSchema,
      prompt: buildPrompt(niche),
    });

    return result.toTextStreamResponse();
  } catch (err) {
    const message = err instanceof Error ? err.message : "Generation failed.";
    return Response.json({ error: message }, { status: 500 });
  }
}
