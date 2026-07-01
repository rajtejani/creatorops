"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

import { Button } from "@/components/ui/button";
import { APP_URL } from "@/lib/constants";
import { fadeInUp, fadeInUpTransition } from "@/lib/motion";

export function Hero() {
  const scrollToDemo = () => {
    document.getElementById("dashboard-preview")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section className="relative overflow-hidden border-b border-border bg-grid">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background" />

      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:py-32">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          transition={fadeInUpTransition}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="mb-4 font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Creator operations platform
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            The Operations Engine for Serious Creators.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Consolidate your brand sponsor tracking, production pipelines, and
            multi-platform analytics into a single dashboard. Built for individual
            creators and media agencies.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href={APP_URL} size="lg" className="w-full sm:w-auto">
              Start Free Trial
              <ArrowRight className="size-4" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto"
              onClick={scrollToDemo}
            >
              <Play className="size-4" />
              Watch Demo
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
