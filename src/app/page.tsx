"use client";

import { useState } from "react";
import { experimental_useObject as useObject } from "@ai-sdk/react";
import type { DeepPartial } from "ai";
import { viralBriefSchema, type ViralBrief } from "@/lib/schema";
import { TopicInput } from "@/components/TopicInput";
import { ResultsDisplay } from "@/components/ResultsDisplay";

export default function Home() {
  const [niche, setNiche] = useState("");

  const { object, submit, isLoading, error } = useObject({
    api: "/api/generate",
    schema: viralBriefSchema,
  });

  function handleGenerate() {
    if (!niche.trim()) return;
    submit({ niche });
  }

  const hasResults = !!object && Object.keys(object).length > 0;

  return (
    <main className="min-h-screen">
      {/* Ambient gradient backdrop */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-ig-purple/20 blur-[120px]" />
        <div className="absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-ig-pink/20 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-ig-orange/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        {/* Header */}
        <header className="mb-10 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/60">
            <span className="ig-gradient h-2 w-2 rounded-full" />
            Instagram Viral Content Engine
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            <span className="ig-gradient-text">Viral Lens</span>
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-base text-white/55">
            Enter a niche and get a complete viral content brief — trending
            subtopics, content ideas, hooks, captions, and hashtag clusters.
          </p>
        </header>

        {/* Input */}
        <div className="mb-10">
          <TopicInput
            value={niche}
            onChange={setNiche}
            onSubmit={handleGenerate}
            isLoading={isLoading}
          />
        </div>

        {/* Error */}
        {error && (
          <div className="mb-8 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-200">
            <p className="font-semibold">Something went wrong</p>
            <p className="mt-1 text-red-200/70">{error.message}</p>
            <p className="mt-2 text-xs text-red-200/50">
              Make sure you have set ANTHROPIC_API_KEY or OPENAI_API_KEY in
              .env.local and restarted the dev server.
            </p>
          </div>
        )}

        {/* Results or empty state */}
        {hasResults ? (
          <ResultsDisplay brief={object as DeepPartial<ViralBrief>} />
        ) : isLoading ? (
          <ResultsDisplay brief={{}} />
        ) : (
          !error && <EmptyState />
        )}
      </div>
    </main>
  );
}

function EmptyState() {
  const features = [
    { icon: "📈", title: "Trending Subtopics", desc: "Spot what's rising" },
    { icon: "💡", title: "Content Ideas", desc: "Concepts with formats" },
    { icon: "🪝", title: "Scroll-Stopping Hooks", desc: "Win the first 2s" },
    { icon: "✍️", title: "Ready Captions", desc: "Copy & paste" },
    { icon: "#️⃣", title: "Hashtag Clusters", desc: "Tiered reach strategy" },
  ];

  return (
    <div className="animate-fade-in rounded-2xl border border-dashed border-white/10 p-10 text-center">
      <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl ig-gradient">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      </div>
      <h2 className="text-xl font-bold text-white">Your viral brief appears here</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-white/45">
        Pick a niche above and hit generate. Results stream in section by
        section.
      </p>
      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {features.map((f) => (
          <div
            key={f.title}
            className="glass rounded-xl p-3 text-center"
          >
            <div className="mb-1 text-2xl">{f.icon}</div>
            <div className="text-xs font-semibold text-white/80">{f.title}</div>
            <div className="text-[11px] text-white/40">{f.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
