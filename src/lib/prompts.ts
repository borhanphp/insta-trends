export function buildPrompt(niche: string): string {
  const clean = niche.trim();

  return `You are a world-class Instagram growth strategist and viral content expert.
You have deep knowledge of the 2026 Instagram algorithm, Reels distribution, the
Explore page, hashtag strategy, and audience psychology.

A creator wants to go viral in this niche: "${clean}"

Produce a complete, actionable viral content brief. Follow these rules:

1. TRENDING SUBTOPICS — Identify 5 subtopics that are genuinely rising in popularity
   inside this niche right now. For each, explain why it's trending and which audience
   segment it appeals to.

2. CONTENT IDEAS — Generate 6 distinct, high-potential viral content ideas. Vary the
   formats (Reels, Carousels, Single Posts, Story Series). Each idea needs a punchy
   title, a unique angle, a 2-second hook, and the algorithmic/psychological reason
   it will perform. Avoid generic advice — be specific and creative.

3. HOOKS — Write 10 scroll-stopping opening lines. They should create curiosity,
   tension, pattern interrupts, or bold claims. Make them feel native to this niche.

4. CAPTIONS — Write 3 ready-to-post captions in different styles (e.g. storytelling,
   listicle, CTA-driven). Include line breaks and tasteful emojis. End with a clear
   call to action.

5. HASHTAG CLUSTERS — Build 3 clusters at different reach tiers:
   - Broad Reach (high volume, competitive)
   - Niche (medium volume, targeted)
   - Micro-community (low volume, highly engaged)
   List tags WITHOUT the # symbol. Explain expected reach and usage for each cluster.

Be specific to "${clean}". No filler, no generic platitudes. Every item must be
immediately usable by a creator today.`;
}
