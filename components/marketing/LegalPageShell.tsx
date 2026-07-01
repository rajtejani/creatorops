"use client";

import Link from "next/link";
import { Children, Fragment, type ReactNode } from "react";

import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/utils";

export interface LegalSection {
  id: string;
  title: string;
  content: ReactNode;
}

interface LegalPageShellProps {
  title: string;
  lastUpdated: string;
  sections: LegalSection[];
}

function renderSectionContent(content: ReactNode) {
  const nodes = Children.toArray(content);

  if (nodes.length === 0) {
    return null;
  }

  if (nodes.length === 1) {
    return nodes[0];
  }

  return nodes.map((node, index) => <Fragment key={index}>{node}</Fragment>);
}

export function LegalPageShell({ title, lastUpdated, sections }: LegalPageShellProps) {
  const sectionIdCounts = new Map<string, number>();
  const normalizedSections = sections.map((section, index) => {
    const count = sectionIdCounts.get(section.id) ?? 0;
    sectionIdCounts.set(section.id, count + 1);
    const normalizedId = count === 0 ? section.id : `${section.id}-${count + 1}`;

    return {
      ...section,
      normalizedId,
      key: `${section.id}-${index}`,
    };
  });

  const sectionIds = normalizedSections.map((section) => section.normalizedId);
  const { activeId, setActiveId } = useActiveSection(sectionIds);

  const handleTocClick = (id: string) => {
    setActiveId(id);
  };

  return (
    <div className="border-b border-border">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <header className="mb-10 border-b border-border pb-8">
          <Link
            href="/"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            &larr; Back to home
          </Link>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {title}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">Last updated: {lastUpdated}</p>
        </header>

        <nav
          className="mb-10 flex gap-2 overflow-x-auto pb-2 lg:hidden"
          aria-label="Table of contents"
        >
          {normalizedSections.map((section) => {
            const isActive = activeId === section.normalizedId;
            return (
              <a
                key={section.key}
                href={`#${section.normalizedId}`}
                onClick={() => handleTocClick(section.normalizedId)}
                className={cn(
                  "shrink-0 rounded-full border px-3 py-1.5 text-xs transition-colors",
                  isActive
                    ? "border-foreground bg-muted font-medium text-foreground"
                    : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground",
                )}
              >
                {section.title}
              </a>
            );
          })}
        </nav>

        <div className="flex gap-12">
          <aside className="hidden w-56 shrink-0 lg:block">
            <nav className="sticky top-24" aria-label="Table of contents">
              <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                On this page
              </p>
              <ul className="space-y-2 border-l border-border">
                {normalizedSections.map((section) => {
                  const isActive = activeId === section.normalizedId;
                  return (
                    <li key={section.key}>
                      <a
                        href={`#${section.normalizedId}`}
                        onClick={() => handleTocClick(section.normalizedId)}
                        className={cn(
                          "block border-l-2 py-1 pl-4 text-sm transition-colors",
                          isActive
                            ? "border-foreground font-medium text-foreground"
                            : "border-transparent text-muted-foreground hover:border-foreground/40 hover:text-foreground",
                        )}
                      >
                        {section.title}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>

          <article className="prose prose-zinc dark:prose-invert prose-legal min-w-0 max-w-none flex-1 prose-headings:scroll-mt-24 prose-headings:font-semibold prose-headings:tracking-tight prose-p:leading-relaxed prose-li:leading-relaxed prose-a:text-foreground prose-a:underline-offset-4 hover:prose-a:text-foreground/80">
            {normalizedSections.map((section) => (
              <section key={section.key} id={section.normalizedId} className="mb-12">
                <h2>{section.title}</h2>
                {renderSectionContent(section.content)}
              </section>
            ))}
          </article>
        </div>
      </div>
    </div>
  );
}
