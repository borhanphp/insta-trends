"use client";

import type { DeepPartial } from "ai";
import type { ViralBrief } from "@/lib/schema";
import { Section } from "./Section";
import { CopyButton } from "./CopyButton";

const FORMAT_STYLES: Record<string, string> = {
  Reel: "bg-pink-500/15 text-pink-300 border-pink-500/30",
  Carousel: "bg-purple-500/15 text-purple-300 border-purple-500/30",
  "Single Post": "bg-orange-500/15 text-orange-300 border-orange-500/30",
  "Story Series": "bg-blue-500/15 text-blue-300 border-blue-500/30",
};

function filterDefined<T>(
  arr: ReadonlyArray<T | undefined> | undefined
): T[] {
  return (arr ?? []).filter((x): x is T => x != null);
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="glass rounded-xl p-4 transition hover:bg-white/[0.06]">
      {children}
    </div>
  );
}

export function ResultsDisplay({ brief }: { brief: DeepPartial<ViralBrief> }) {
  const subtopics = filterDefined(brief.trendingSubtopics);
  const ideas = filterDefined(brief.contentIdeas);
  const hooks = filterDefined(brief.hooks);
  const captions = filterDefined(brief.captions);
  const clusters = filterDefined(brief.hashtagClusters);

  const hasAny =
    subtopics.length > 0 ||
    ideas.length > 0 ||
    hooks.length > 0 ||
    captions.length > 0 ||
    clusters.length > 0;

  if (!hasAny) {
    return <LoadingSkeleton />;
  }

  return (
    <div className="space-y-10">
      {subtopics.length > 0 && (
        <Section
          index={1}
          title="Trending Subtopics"
          subtitle="What's rising in this niche right now"
        >
          <div className="grid gap-3 sm:grid-cols-2">
            {subtopics.map((s, i) => (
              <Card key={i}>
                <h3 className="mb-1.5 font-semibold text-white">{s.topic}</h3>
                <p className="text-sm text-white/60">
                  <span className="text-white/40">Why trending: </span>
                  {s.whyTrending}
                </p>
                <p className="mt-1 text-sm text-white/60">
                  <span className="text-white/40">Appeals to: </span>
                  {s.audienceAppeal}
                </p>
              </Card>
            ))}
          </div>
        </Section>
      )}

      {ideas.length > 0 && (
        <Section
          index={2}
          title="Viral Content Ideas"
          subtitle="Ready-to-execute concepts with formats and hooks"
        >
          <div className="grid gap-3 lg:grid-cols-2">
            {ideas.map((idea, i) => (
              <Card key={i}>
                <div className="mb-2 flex items-start justify-between gap-3">
                  <h3 className="font-semibold leading-snug text-white">
                    {idea.title}
                  </h3>
                  {idea.format && (
                    <span
                      className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                        FORMAT_STYLES[idea.format] ??
                        "border-white/15 bg-white/5 text-white/70"
                      }`}
                    >
                      {idea.format}
                    </span>
                  )}
                </div>
                <p className="text-sm text-white/70">{idea.angle}</p>
                {idea.hook && (
                  <p className="mt-2 rounded-lg border-l-2 border-pink-500/60 bg-white/5 py-1.5 pl-3 text-sm italic text-white/80">
                    “{idea.hook}”
                  </p>
                )}
                {idea.whyItWorks && (
                  <p className="mt-2 text-xs text-white/45">
                    <span className="font-medium text-white/60">Why it works: </span>
                    {idea.whyItWorks}
                  </p>
                )}
              </Card>
            ))}
          </div>
        </Section>
      )}

      {hooks.length > 0 && (
        <Section
          index={3}
          title="Scroll-Stopping Hooks"
          subtitle="Opening lines that win the first 2 seconds"
        >
          <div className="grid gap-2 sm:grid-cols-2">
            {hooks.map((hook, i) => (
              <div
                key={i}
                className="glass flex items-start gap-3 rounded-lg p-3"
              >
                <span className="ig-gradient-text text-sm font-bold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-sm text-white/80">{hook}</p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {captions.length > 0 && (
        <Section
          index={4}
          title="Ready-to-Post Captions"
          subtitle="Different styles — copy and paste"
        >
          <div className="grid gap-3 lg:grid-cols-3">
            {captions.map((cap, i) => (
              <Card key={i}>
                <div className="mb-2 flex items-center justify-between">
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-medium text-white/70">
                    {cap.style}
                  </span>
                  <CopyButton text={cap.text ?? ""} />
                </div>
                <p className="whitespace-pre-wrap text-sm leading-relaxed text-white/75">
                  {cap.text}
                </p>
              </Card>
            ))}
          </div>
        </Section>
      )}

      {clusters.length > 0 && (
        <Section
          index={5}
          title="Hashtag Clusters"
          subtitle="Tiered strategy from broad reach to micro-community"
        >
          <div className="grid gap-3 lg:grid-cols-3">
            {clusters.map((cluster, i) => {
              const tagString = (cluster.tags ?? [])
                .map((t) => `#${t}`)
                .join(" ");
              return (
                <Card key={i}>
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="font-semibold text-white">{cluster.tier}</h3>
                    <CopyButton text={tagString} label="Copy tags" />
                  </div>
                  <div className="mb-3 flex flex-wrap gap-1.5">
                    {(cluster.tags ?? []).map((tag, j) => (
                      <span
                        key={j}
                        className="rounded-md bg-ig-pink/15 px-2 py-0.5 text-xs text-pink-200"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                  {cluster.reachDescription && (
                    <p className="text-xs text-white/45">
                      {cluster.reachDescription}
                    </p>
                  )}
                </Card>
              );
            })}
          </div>
        </Section>
      )}
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="space-y-8">
      {[1, 2, 3].map((n) => (
        <div key={n}>
          <div className="mb-4 flex items-center gap-3">
            <div className="skeleton h-8 w-8 rounded-lg" />
            <div className="space-y-2">
              <div className="skeleton h-4 w-40 rounded" />
              <div className="skeleton h-3 w-56 rounded" />
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[0, 1].map((m) => (
              <div key={m} className="skeleton h-28 rounded-xl" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
