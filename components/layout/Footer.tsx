import Link from "next/link";

import { AnimatedNavLink } from "@/components/ui/animated-nav-link";

const footerLinks = {
  product: [
    { label: "Features", sectionId: "features" },
    { label: "Pricing", sectionId: "pricing" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
  support: [{ label: "support@creatorops.io", href: "mailto:support@creatorops.io" }],
};

const footerLinkClass = "text-sm text-muted-foreground transition-colors hover:text-foreground";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-1">
          <Link href="/" className="flex items-center gap-1 text-lg font-semibold tracking-tight">
            <span className="text-foreground">Creator</span>
            <span className="font-mono text-muted-foreground">OPS</span>
          </Link>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Operations and workflow management for digital creators and media agencies.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Product
          </h3>
          <ul className="mt-4 space-y-2">
            {footerLinks.product.map((link) => (
              <li key={link.sectionId}>
                <AnimatedNavLink
                  as="link"
                  href={`/#${link.sectionId}`}
                  className={footerLinkClass}
                >
                  {link.label}
                </AnimatedNavLink>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Legal
          </h3>
          <ul className="mt-4 space-y-2">
            {footerLinks.legal.map((link) => (
              <li key={link.href}>
                <AnimatedNavLink as="link" href={link.href} className={footerLinkClass}>
                  {link.label}
                </AnimatedNavLink>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Support
          </h3>
          <ul className="mt-4 space-y-2">
            {footerLinks.support.map((link) => (
              <li key={link.href}>
                <AnimatedNavLink as="a" href={link.href} className={footerLinkClass}>
                  {link.label}
                </AnimatedNavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-4 py-6 text-center text-xs text-muted-foreground sm:px-6">
          &copy; {new Date().getFullYear()} CreatorOPS. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
