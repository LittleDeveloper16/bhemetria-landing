/**
 * FigureGallery — accessible figure register with method filters and a native
 * <dialog> lightbox. Receives fully serialisable figure records from Astro.
 */
import { useEffect, useRef, useState } from 'react';
import type { ResearchFigure, MethodFilter } from '../../data/research';
import { METHOD_FILTERS } from '../../data/research';

interface Props {
  figures: ResearchFigure[];
}

function StatusTag({ status }: { status: ResearchFigure['status'] }) {
  const pending = status === 'pending';
  return (
    <span
      className={`inline-flex items-center gap-1.5 border px-2 py-1 font-mono text-[0.5625rem] uppercase tracking-[0.08em] ${
        pending
          ? 'border-[#c9a273]/50 bg-[#f0e3d0] text-[#7a4a1c]'
          : 'border-forest-600/40 bg-sage-200/60 text-forest-700'
      }`}
    >
      <span className={`h-1 w-1 rounded-full ${pending ? 'bg-[#9a5f26]' : 'bg-forest-600'}`} />
      {pending ? 'Pending verification' : 'Verified'}
    </span>
  );
}

export default function FigureGallery({ figures }: Props) {
  const [filter, setFilter] = useState<MethodFilter>('All');
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visible = filter === 'All' ? figures : figures.filter((f) => f.method === filter);
  const active = visible.find((f) => f.slug === activeSlug) ?? null;
  const activeIndex = active ? visible.findIndex((f) => f.slug === active.slug) : -1;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (active && !dialog.open) {
      dialog.showModal();
    } else if (!active && dialog.open) {
      dialog.close();
    }
  }, [active]);

  function step(direction: -1 | 1) {
    if (activeIndex < 0) return;
    const next = visible[(activeIndex + direction + visible.length) % visible.length];
    setActiveSlug(next.slug);
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-y border-line py-3">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter figures by method">
          {METHOD_FILTERS.map((method) => {
            const selected = filter === method;
            const count = method === 'All' ? figures.length : figures.filter((f) => f.method === method).length;
            return (
              <button
                key={method}
                type="button"
                onClick={() => {
                  setFilter(method);
                  setActiveSlug(null);
                }}
                aria-pressed={selected}
                className={`inline-flex items-center gap-1.5 border px-2.5 py-1.5 font-mono text-[0.5625rem] uppercase tracking-[0.08em] transition-colors ${
                  selected
                    ? 'border-forest-700 bg-forest-800 text-paper'
                    : 'border-line-strong text-ink-soft hover:border-forest-600 hover:text-forest-700'
                }`}
              >
                {method}
                <span className={selected ? 'text-lime-300' : 'text-muted'}>{String(count).padStart(2, '0')}</span>
              </button>
            );
          })}
        </div>
        <p className="font-mono text-[0.5625rem] uppercase tracking-[0.08em] text-muted" aria-live="polite">
          {visible.length} plate{visible.length === 1 ? '' : 's'} shown · all pending
        </p>
      </div>

      {visible.length === 0 ? (
        <p className="py-12 text-center text-sm text-muted">No plates for this method yet.</p>
      ) : (
        <ul className="mt-6 grid gap-x-6 gap-y-10 md:grid-cols-2">
          {visible.map((figure) => (
            <li key={figure.slug}>
              <button
                type="button"
                onClick={() => setActiveSlug(figure.slug)}
                className="group block w-full text-left"
              >
                <span className="sr-only">Open larger view: </span>
                <span className="mb-2 flex items-center justify-between gap-3 border-b border-line pb-2">
                  <span className="font-mono text-[0.625rem] tracking-[0.1em] text-pending">{figure.id}</span>
                  <StatusTag status={figure.status} />
                </span>
                <span className="plate plate-frame reg-marks relative block overflow-hidden">
                  <img
                    src={figure.src}
                    alt={figure.alt}
                    width={figure.width}
                    height={figure.height}
                    loading="lazy"
                    decoding="async"
                    className="block w-full bg-paper-deep object-cover transition-transform duration-500 group-hover:scale-[1.008]"
                    style={{ aspectRatio: `${figure.width} / ${figure.height}` }}
                  />
                  <span className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center border border-ink/20 bg-paper/90 text-ink opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                      <path d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM21 21l-4.3-4.3M8 11h6M11 8v6" />
                    </svg>
                  </span>
                </span>
                <span className="mt-3 flex items-baseline justify-between gap-4">
                  <span className="font-display text-[1.05rem] font-medium leading-snug tracking-[-0.02em] text-ink group-hover:text-forest-700">
                    {figure.title}
                  </span>
                  <span className="shrink-0 font-mono text-[0.5625rem] uppercase tracking-[0.06em] text-muted">
                    {figure.method}
                  </span>
                </span>
                <span className="mt-1.5 block line-clamp-2 text-[0.8125rem] leading-relaxed text-ink-soft">
                  {figure.caption}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      <dialog
        ref={dialogRef}
        onClose={() => setActiveSlug(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
        aria-labelledby="lightbox-title"
        className="m-auto max-h-[92dvh] w-[calc(100vw-1.5rem)] max-w-5xl overflow-y-auto border border-line bg-paper p-0 text-ink shadow-2xl"
      >
        {active && (
          <div>
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-paper/95 px-4 py-3 backdrop-blur sm:px-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-[0.625rem] tracking-[0.1em] text-pending">{active.id}</span>
                <StatusTag status={active.status} />
              </div>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="flex h-8 w-8 items-center justify-center border border-line-strong text-ink transition-colors hover:border-forest-700 hover:bg-sage-200/50"
                aria-label="Close figure viewer"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            </div>

            <div className="p-4 sm:p-6">
              <div className="grid-paper border border-line p-2 sm:p-4">
                <img
                  src={active.src}
                  alt={active.alt}
                  width={active.width}
                  height={active.height}
                  className="mx-auto block w-full bg-paper-deep"
                  style={{ aspectRatio: `${active.width} / ${active.height}` }}
                />
              </div>

              <div className="mt-5 grid gap-6 md:grid-cols-12">
                <div className="md:col-span-8">
                  <h2 id="lightbox-title" className="font-display text-[1.35rem] font-medium tracking-[-0.03em]">
                    {active.title}
                  </h2>
                  <p className="mt-2 text-[0.875rem] leading-relaxed text-ink-soft">{active.caption}</p>
                  <p className="mt-3 border-l-2 border-pending pl-3 text-[0.75rem] leading-relaxed text-ink-soft">
                    <span className="font-mono text-[0.5625rem] uppercase tracking-[0.08em] text-pending">
                      Note ·
                    </span>{' '}
                    {active.note}
                  </p>
                </div>
                <dl className="space-y-2 border-t border-line pt-4 md:col-span-4 md:border-l md:border-t-0 md:pl-5 md:pt-0">
                  <div>
                    <dt className="font-mono text-[0.5625rem] uppercase tracking-[0.08em] text-muted">Method</dt>
                    <dd className="text-[0.8125rem] text-ink">{active.methodLong}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[0.5625rem] uppercase tracking-[0.08em] text-muted">Question</dt>
                    <dd className="text-[0.8125rem] leading-relaxed text-ink">{active.question}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[0.5625rem] uppercase tracking-[0.08em] text-muted">File</dt>
                    <dd className="break-all font-mono text-[0.625rem] text-ink-soft">
                      {active.src} · {active.width}×{active.height}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-4">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="inline-flex items-center gap-2 border border-line-strong px-3 py-2 font-mono text-[0.5625rem] uppercase tracking-[0.08em] text-ink transition-colors hover:border-forest-700"
                >
                  ← Previous plate
                </button>
                <span className="font-mono text-[0.5625rem] uppercase tracking-[0.08em] text-muted">
                  {activeIndex + 1} / {visible.length}
                </span>
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="inline-flex items-center gap-2 border border-line-strong px-3 py-2 font-mono text-[0.5625rem] uppercase tracking-[0.08em] text-ink transition-colors hover:border-forest-700"
                >
                  Next plate →
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
