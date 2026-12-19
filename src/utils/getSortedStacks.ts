import { getEntry, type CollectionEntry } from "astro:content";
import { getRelativeLocaleUrl } from "astro:i18n";
import config from "@/config";

export type SequencedStack = {
  entry: CollectionEntry<"stacks">;
  yearLabel: string;
};

/**
 * Sort Stacks books by publication year descending (newest published first).
 * Books without a verified publication year appear after dated titles.
 */
export function getSortedStacks(
  entries: CollectionEntry<"stacks">[]
): SequencedStack[] {
  const published = entries.filter(({ data }) => !data.draft);

  const sorted = [...published].sort((a, b) => {
    const yearA = a.data.year ?? -1;
    const yearB = b.data.year ?? -1;
    if (yearB !== yearA) return yearB - yearA;
    const addedDiff =
      b.data.addedDatetime.getTime() - a.data.addedDatetime.getTime();
    if (addedDiff !== 0) return addedDiff;
    return a.id.localeCompare(b.id);
  });

  return sorted.map(entry => ({
    entry,
    yearLabel: entry.data.year ? String(entry.data.year) : "",
  }));
}

export async function getEnglishStack(id: string) {
  return getEntry("englishStacks", id);
}

export function getStackUrl(id: string, locale = config.site.lang) {
  return getRelativeLocaleUrl(locale, `stacks/${id}`);
}
