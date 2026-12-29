// One emoji icon per category, shown in a coloured circle on cards.
// Emoji only — no image files or icon libraries needed.
export const CATEGORY_ICONS: Record<string, string> = {
  Electronics: "🎧",
  Books: "📚",
  Documents: "🪪",
  Clothing: "🧥",
  Keys: "🔑",
  Other: "🎒",
};

// CSS class for the circle colour, e.g. "Books" -> "cat-books".
export function categoryClass(category: string): string {
  return `cat-${category.toLowerCase()}`;
}
