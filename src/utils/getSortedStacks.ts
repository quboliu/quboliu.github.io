import { getEntry, type CollectionEntry } from "astro:content";
import { getRelativeLocaleUrl } from "astro:i18n";
import config from "@/config";

export type SequencedStack = {
  entry: CollectionEntry<"stacks">;
  sequenceNumber: number;
  sequenceLabel: string;
};

/**
 * Assign stable 1-based sequence numbers in append order (oldest = #001),
 * then return cards newest-first for the continuously appended Stacks feed.
 */
export function getSortedStacks(
  entries: CollectionEntry<"stacks">[]
): SequencedStack[] {
  const published = entries.filter(({ data }) => !data.draft);

  const chronological = [...published].sort(
    (a, b) =>
      a.data.addedDatetime.getTime() - b.data.addedDatetime.getTime() ||
      a.id.localeCompare(b.id)
  );

  const sequenced = chronological.map((entry, index) => {
    const sequenceNumber = index + 1;
    return {
      entry,
      sequenceNumber,
      sequenceLabel: `#${String(sequenceNumber).padStart(3, "0")}`,
    };
  });

  return sequenced.reverse();
}

export async function getEnglishStack(id: string) {
  return getEntry("englishStacks", id);
}

export function getStackUrl(id: string, locale = config.site.lang) {
  return getRelativeLocaleUrl(locale, `stacks/${id}`);
}
