"use client";

import { motion } from "framer-motion";
import { BarChart3, Handshake, Send } from "lucide-react";

import { FadeInUp } from "@/components/motion/FadeInUp";
import { fadeInUp, fadeInUpTransition, staggerDelay } from "@/lib/motion";

const features = [
  {
    icon: Handshake,
    title: "Sponsor Pipeline",
    description:
      "CRM tracking for brand deals, deliverables, and automated invoicing status. See which contracts are active, which assets are overdue, and which payouts are pending — without a spreadsheet.",
  },
  {
    icon: BarChart3,
    title: "Content Analytics Aggregator",
    description:
      "Real-time API data syncing from YouTube, Twitch, and TikTok into one normalized view. Compare performance across platforms with consistent metrics instead of three separate dashboards.",
  },
  {
    icon: Send,
    title: "Asset Distribution",
    description:
      "Multi-platform video and graphic deployment scheduler with micro-approval workflows. Route drafts to editors, brand managers, or sponsors before anything goes live.",
  },
];

export function FeatureMatrix() {
  return (
    <section id="features" className="border-b border-border py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <FadeInUp className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Core capabilities
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Three systems. One operations layer.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            CreatorOPS replaces the patchwork of Notion boards, Google Sheets, and
            platform-native analytics tabs that most creator teams run today.
          </p>
        </FadeInUp>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {features.map((feature, index) => (
            <motion.article
              key={feature.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={fadeInUp}
              transition={{ ...fadeInUpTransition, delay: staggerDelay(index) }}
              className="rounded-xl border border-border bg-muted/50 p-6"
            >
              <div className="mb-4 inline-flex rounded-lg border border-border bg-background p-2.5">
                <feature.icon className="size-5 text-foreground" aria-hidden />
              </div>
              <h3 className="text-lg font-semibold text-foreground">{feature.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
