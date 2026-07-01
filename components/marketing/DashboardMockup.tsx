"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import { FadeInUp } from "@/components/motion/FadeInUp";

const kanbanColumns = [
  {
    title: "Sponsor",
    cards: [
      { label: "Nike Q3 Integration", status: "Contract signed" },
      { label: "Spotify Podcast", status: "Awaiting brief" },
    ],
  },
  {
    title: "In Production",
    cards: [
      { label: "YouTube Review", status: "Edit v2" },
      { label: "Twitch Stream Kit", status: "Assets due Fri" },
    ],
  },
  {
    title: "Published",
    cards: [
      { label: "TikTok Series Ep.4", status: "Live — 142K views" },
      { label: "YT Short #28", status: "Live — 89K views" },
    ],
  },
];

const chartBars = [40, 65, 45, 80, 55, 90, 70];

export function DashboardMockup() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section
      id="dashboard-preview"
      className="border-b border-border py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <FadeInUp className="mb-10 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Dashboard preview
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            One view across deals, production, and performance.
          </h2>
        </FadeInUp>

        <motion.div ref={ref} style={{ y }} className="mx-auto max-w-5xl">
          <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 shadow-2xl shadow-black/40">
            <div className="flex items-center gap-2 border-b border-zinc-800 px-4 py-3">
              <span className="size-2.5 rounded-full bg-zinc-700" />
              <span className="size-2.5 rounded-full bg-zinc-700" />
              <span className="size-2.5 rounded-full bg-zinc-700" />
              <span className="ml-3 font-mono text-xs text-zinc-500">
                app.creatorops.io/dashboard
              </span>
            </div>

            <div className="flex min-h-[420px] flex-col lg:flex-row">
              <aside className="hidden w-48 shrink-0 border-r border-zinc-800 bg-zinc-950 p-4 lg:block">
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-600">
                  Workspace
                </p>
                <ul className="mt-4 space-y-2">
                  {["Overview", "Sponsors", "Pipeline", "Analytics", "Distribution"].map(
                    (item, i) => (
                      <li
                        key={item}
                        className={`rounded-md px-2 py-1.5 text-xs ${
                          i === 0
                            ? "bg-zinc-800 text-zinc-100"
                            : "text-zinc-500"
                        }`}
                      >
                        {item}
                      </li>
                    ),
                  )}
                </ul>
              </aside>

              <div className="flex flex-1 flex-col gap-4 p-4 sm:p-6">
                <div className="grid gap-4 sm:grid-cols-3">
                  {kanbanColumns.map((col) => (
                    <div
                      key={col.title}
                      className="rounded-lg border border-zinc-800 bg-zinc-950 p-3"
                    >
                      <p className="mb-3 text-xs font-medium text-zinc-400">
                        {col.title}
                      </p>
                      <div className="space-y-2">
                        {col.cards.map((card) => (
                          <div
                            key={card.label}
                            className="rounded-md border border-zinc-800 bg-zinc-900 p-2.5"
                          >
                            <p className="text-xs font-medium text-zinc-200">
                              {card.label}
                            </p>
                            <p className="mt-1 font-mono text-[10px] text-zinc-500">
                              {card.status}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rounded-lg border border-zinc-800 bg-zinc-950 p-4">
                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-xs font-medium text-zinc-400">
                      Cross-platform views (7d)
                    </p>
                    <div className="flex gap-3 font-mono text-[10px] text-zinc-500">
                      <span className="flex items-center gap-1">
                        <span className="size-2 rounded-sm bg-zinc-400" />
                        YouTube
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="size-2 rounded-sm bg-zinc-600" />
                        Twitch
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="size-2 rounded-sm bg-zinc-500" />
                        TikTok
                      </span>
                    </div>
                  </div>
                  <div className="flex h-24 items-end gap-2">
                    {chartBars.map((height, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t bg-zinc-700"
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
