/** Reading progress bar driven by a CSS scroll-timeline (no JavaScript). */
export function ReadingProgress() {
  return (
    <div
      aria-hidden
      className="reading-progress fixed inset-x-0 top-0 z-[55] h-1 bg-gradient-to-r from-brand-500 via-sage-300 to-brand-600"
    />
  );
}
