export function getSectionHref(sectionId: string, isHome: boolean): string {
  return isHome ? `#${sectionId}` : `/#${sectionId}`;
}
