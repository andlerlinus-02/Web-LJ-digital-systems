interface StickyPageHeaderProps {
  title: string;
  tagline?: string;
  summary?: string;
}

export function StickyPageHeader({
  title,
  tagline,
  summary,
}: StickyPageHeaderProps) {
  return (
    <div className="border-b border-[#d8e2f0] bg-white/95 backdrop-blur-md lg:sticky lg:top-16 lg:z-30">
      <div className="mx-auto max-w-7xl px-6 py-5 lg:px-10 lg:py-6">
        <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
          <div className={summary ? "lg:col-span-6" : "lg:col-span-12"}>
            <h1 className="font-display text-3xl font-bold leading-tight tracking-[-0.03em] text-[#0f1b33] sm:text-4xl lg:text-5xl">
              {title}
            </h1>
            {tagline && (
              <p className="mt-1.5 text-base font-semibold text-[#1e4db7]">
                {tagline}
              </p>
            )}
          </div>
          {summary && (
            <div className="lg:col-span-6">
              <p className="text-base leading-relaxed text-[#52627a]">
                {summary}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
