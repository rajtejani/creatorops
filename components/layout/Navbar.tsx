"use client";

import { Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { useTheme } from "@/components/layout/ThemeProvider";
import { AnimatedNavLink } from "@/components/ui/animated-nav-link";
import { Button } from "@/components/ui/button";
import { useActiveSection } from "@/hooks/useActiveSection";
import { APP_URL } from "@/lib/constants";
import { getSectionHref } from "@/lib/navigation";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Features", sectionId: "features" },
  { label: "Pricing", sectionId: "pricing" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { theme, toggleTheme } = useTheme();
  const { activeId } = useActiveSection(
    ["features", "pricing"],
    isHome,
  );

  const isNavLinkActive = (sectionId: string) => {
    return isHome && activeId === sectionId;
  };

  const navLinkClass = (sectionId: string) =>
    cn(
      "text-sm transition-colors",
      isNavLinkActive(sectionId)
        ? "font-medium text-foreground"
        : "text-muted-foreground hover:text-foreground",
    );

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-1 text-lg font-semibold tracking-tight">
          <span className="text-foreground">Creator</span>
          <span className="font-mono text-muted-foreground">OPS</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <AnimatedNavLink
              as="link"
              key={link.sectionId}
              href={getSectionHref(link.sectionId, isHome)}
              active={isNavLinkActive(link.sectionId)}
              className={navLinkClass(link.sectionId)}
            >
              {link.label}
            </AnimatedNavLink>
          ))}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="inline-flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground"
          >
            {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
          <Button href={APP_URL} size="sm">
            Launch App
          </Button>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="inline-flex size-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground"
          >
            {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-lg border border-border text-muted-foreground"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((prev) => !prev)}
          >
            {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "border-t border-border bg-background md:hidden",
          isOpen ? "block" : "hidden",
        )}
      >
        <nav className="flex flex-col gap-1 px-4 py-4" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <AnimatedNavLink
              as="link"
              key={link.sectionId}
              href={getSectionHref(link.sectionId, isHome)}
              active={isNavLinkActive(link.sectionId)}
              className={cn(
                "rounded-lg px-3 py-2.5 text-sm",
                isNavLinkActive(link.sectionId)
                  ? "bg-muted font-medium text-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </AnimatedNavLink>
          ))}
          <Button href={APP_URL} className="mt-2 w-full" onClick={() => setIsOpen(false)}>
            Launch App
          </Button>
        </nav>
      </div>
    </header>
  );
}
