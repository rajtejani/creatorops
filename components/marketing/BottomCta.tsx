"use client";

import { ArrowRight } from "lucide-react";
import { type FormEvent, useState } from "react";

import { FadeInUp } from "@/components/motion/FadeInUp";
import { Button } from "@/components/ui/button";
import { APP_URL } from "@/lib/constants";

export function BottomCta() {
  const [email, setEmail] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    window.location.href = APP_URL;
  };

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <FadeInUp>
          <div className="relative overflow-hidden rounded-2xl border border-border bg-muted px-6 py-12 sm:px-12 sm:py-16">
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" />
            <div className="relative mx-auto max-w-xl text-center">
              <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Run your creator business like an operator.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Start with a 14-day trial. Connect your platforms, import your active
                sponsor deals, and see your full pipeline in under ten minutes.
              </p>

              <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-3 sm:flex-row">
                <label htmlFor="cta-email" className="sr-only">
                  Work email
                </label>
                <input
                  id="cta-email"
                  type="email"
                  required
                  placeholder="you@studio.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-11 flex-1 rounded-lg border border-border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-foreground/40 focus:outline-none focus:ring-1 focus:ring-foreground/30"
                />
                <Button type="submit" size="lg" className="shrink-0">
                  Get Started
                  <ArrowRight className="size-4" />
                </Button>
              </form>

              <p className="mt-4 text-xs text-muted-foreground">
                No credit card required. Signup continues in the CreatorOPS app.
              </p>
            </div>
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}
