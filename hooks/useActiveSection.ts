"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export function useActiveSection(sectionIds: string[], enabled = true) {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? "");
  const ratiosRef = useRef<Map<string, number>>(new Map());
  const clickedRef = useRef(false);

  const setActiveIdImmediate = useCallback((id: string) => {
    clickedRef.current = true;
    setActiveId(id);
    window.setTimeout(() => {
      clickedRef.current = false;
    }, 800);
  }, []);

  useEffect(() => {
    if (!enabled || sectionIds.length === 0) {
      return;
    }

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (clickedRef.current) {
          return;
        }

        entries.forEach((entry) => {
          ratiosRef.current.set(entry.target.id, entry.intersectionRatio);
        });

        let bestId = sectionIds[0];
        let bestRatio = 0;

        sectionIds.forEach((id) => {
          const ratio = ratiosRef.current.get(id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        });

        if (bestRatio > 0) {
          setActiveId(bestId);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      },
    );

    elements.forEach((el) => observer.observe(el));

    const ratios = ratiosRef.current;

    return () => {
      observer.disconnect();
      ratios.clear();
    };
  }, [enabled, sectionIds]);

  return { activeId, setActiveId: setActiveIdImmediate };
}
