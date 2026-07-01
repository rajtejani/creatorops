"use client";

import { FadeInUp } from "@/components/motion/FadeInUp";
import { staggerDelay } from "@/lib/motion";

const metrics = [
  { value: "$42M+", label: "Payouts Tracked" },
  { value: "12,000+", label: "Hours Saved" },
  { value: "3", label: "Platform APIs Synced" },
  { value: "99.9%", label: "Uptime SLA" },
];

export function MetricsBar() {
  return (
    <section id="pricing" className="border-b border-border py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <FadeInUp className="rounded-xl border border-border bg-muted/30">
          <div className="grid grid-cols-2 divide-x divide-y divide-border md:grid-cols-4 md:divide-y-0">
            {metrics.map((metric, index) => (
              <FadeInUp key={metric.label} delay={staggerDelay(index)} className="px-6 py-8 text-center">
                <p className="font-mono text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  {metric.value}
                </p>
                <p className="mt-2 text-xs uppercase tracking-wider text-muted-foreground">
                  {metric.label}
                </p>
              </FadeInUp>
            ))}
          </div>
        </FadeInUp>

        <FadeInUp delay={staggerDelay(metrics.length)} className="mx-auto mt-8 max-w-xl text-center text-sm text-muted-foreground">
          Metrics reflect aggregate usage across CreatorOPS workspaces. Individual
          results vary by team size and platform integrations.
        </FadeInUp>
      </div>
    </section>
  );
}
