import { ArrowLeft, Home } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-svh items-center justify-center overflow-hidden bg-grid px-4 py-20 sm:px-6">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/30 via-background/80 to-background" />

      <div className="relative mx-auto max-w-lg text-center">
        <p className="mt-4 font-mono text-7xl font-semibold tracking-tighter text-foreground sm:text-8xl">
          404
        </p>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          This page could not be found.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          The page you&apos;re looking for doesn&apos;t exist, was moved, or the URL may be
          incorrect. Head back to the homepage or explore the product.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/" size="lg" className="w-full sm:w-auto">
            <Home className="size-4" />
            Back to Home
          </Button>
          <Button href="/#features" variant="outline" size="lg" className="w-full sm:w-auto">
            <ArrowLeft className="size-4" />
            View Features
          </Button>
        </div>
      </div>
    </section>
  );
}
