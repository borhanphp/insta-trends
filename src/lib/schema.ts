import { z } from "zod";

export const contentFormat = z.enum([
  "Reel",
  "Carousel",
  "Single Post",
  "Story Series",
]);

export const viralBriefSchema = z.object({
  niche: z.string().describe("The niche / topic the user entered."),
  trendingSubtopics: z
    .array(
      z.object({
        topic: z.string().describe("A specific trending subtopic."),
        whyTrending: z.string().describe("Why it is trending right now."),
        audienceAppeal: z
          .string()
          .describe("Which audience segment it appeals to and why."),
      })
    )
    .describe("5 currently trending subtopics within the niche."),
  contentIdeas: z
    .array(
      z.object({
        title: z.string().describe("A punchy, scroll-stopping content title."),
        format: contentFormat.describe("Best Instagram format for this idea."),
        angle: z
          .string()
          .describe("The unique angle / perspective that makes it viral."),
        hook: z
          .string()
          .describe("The opening line that grabs attention in the first 2 seconds."),
        whyItWorks: z
          .string()
          .describe("The psychological / algorithmic reason this will perform."),
      })
    )
    .describe("6 high-potential viral content ideas."),
  hooks: z
    .array(z.string())
    .describe("10 scroll-stopping hook lines usable across content."),
  captions: z
    .array(
      z.object({
        style: z.string().describe("Caption style, e.g. Storytelling, Listicle, CTA-driven."),
        text: z
          .string()
          .describe("A full ready-to-post caption with line breaks and emojis."),
      })
    )
    .describe("3 ready-to-post captions in different styles."),
  hashtagClusters: z
    .array(
      z.object({
        tier: z.string().describe("Tier name: Broad Reach, Niche, or Micro-community."),
        tags: z.array(z.string()).describe("Hashtags without the # symbol."),
        reachDescription: z
          .string()
          .describe("Expected reach and how to use this cluster."),
      })
    )
    .describe("3 hashtag clusters at different reach tiers."),
});

export type ViralBrief = z.infer<typeof viralBriefSchema>;
