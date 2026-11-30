/**
 * ResearchChart — Chart.js island.
 *
 * Renders one chart from a serializable `charts` array received from Astro.
 * Charts without verified points render the honest empty frame with a
 * "NO VERIFIED DATASET" watermark; charts with transcribed result points
 * (removal efficiency, residual concentration) plot them directly.
 * Chart.js is loaded lazily, only when the island becomes visible, keeping the
 * rest of the site JavaScript-free.
 */
import { useEffect, useRef, useState } from 'react';
import { ADSORPTION_CHARTS, type ChartSpec } from '../../data/research';

const MONO = '"Geist Mono Variable", ui-monospace, monospace';

const KIND_LABEL: Record<ChartSpec['kind'], string> = {
  calibration: 'Calibration / survey frame',
  efficiency: 'Removal efficiency',
  residual: 'Residual concentration',
};

function buildConfig(spec: ChartSpec) {
  const series = spec.series.length > 0 ? spec.series : [];
  return {
    type: 'line',
    data: {
      datasets: series.map((s, i) => ({
        id: s.id,
        label: s.label,
        data: s.data,
        borderColor: i === 0 ? '#315f46' : '#c6e86b',
        backgroundColor: 'rgba(49, 95, 70, 0.06)',
        borderWidth: 1.5,
        pointRadius: 4,
        pointBackgroundColor: '#315f46',
        tension: 0.25,
        fill: true,
      })),
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      parsing: false,
      devicePixelRatio: Math.min(typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1, 2),
      interaction: { mode: 'nearest', intersect: false },
      plugins: {
        legend: { display: series.length > 1, position: 'top', labels: { boxWidth: 10, boxHeight: 10 } },
        tooltip: {
          enabled: series.length > 0,
          callbacks: {
            title: (items: Array<{ dataset: { label?: string }; parsed: { x: number } }>) => {
              const item = items[0];
              return `${item.dataset.label ?? ''} — contact time ${item.parsed.x} min`;
            },
            label: (item: { dataset: { label?: string }; parsed: { y: number } }) =>
              `${item.dataset.label ?? ''}: ${item.parsed.y}`,
          },
        },
      },
      scales: {
        x: {
          type: 'linear',
          min: spec.min ?? 0,
          max: spec.max ?? 1,
          reverse: spec.xReverse ?? false,
          grid: { color: '#dee1d6', drawTicks: false },
          border: { color: '#c3c8b6' },
          ticks: { display: false },
          title: {
            display: true,
            text: spec.xLabel,
            color: '#5c6758',
            font: { family: MONO, size: 10 },
            padding: { top: 10 },
          },
        },
        y: {
          type: 'linear',
          min: spec.min ?? 0,
          max: spec.max ?? 1,
          grid: { color: '#dee1d6', drawTicks: false },
          border: { color: '#c3c8b6' },
          ticks: { display: false },
          title: {
            display: true,
            text: spec.yLabel,
            color: '#5c6758',
            font: { family: MONO, size: 10 },
            padding: { bottom: 10 },
          },
        },
      },
    },
    plugins:
      spec.series.length > 0
        ? []
        : [
            {
              id: 'noVerifiedData',
              afterDraw(chart: {
                ctx: CanvasRenderingContext2D;
                chartArea: { left: number; right: number; top: number; bottom: number };
              }) {
                if (spec.series.length > 0) return;
                const { ctx, chartArea } = chart;
                const x = (chartArea.left + chartArea.right) / 2;
                const y = (chartArea.top + chartArea.bottom) / 2;
                ctx.save();
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillStyle = '#c3c8b6';
                ctx.font = `500 11px ${MONO}`;
                ctx.fillText('NO VERIFIED DATASET', x, y - 8);
                ctx.fillStyle = '#dde1d6';
                ctx.font = `9px ${MONO}`;
                ctx.fillText('PLOT RENDERS WHEN VERIFIED DATA IS SUPPLIED', x, y + 12);
                ctx.restore();
              },
            },
          ],
  };
}

export default function ResearchChart({ charts }: { charts?: ChartSpec[] }) {
  const [activeId, setActiveId] = useState<string>(charts?.[0]?.id ?? ADSORPTION_CHARTS[0].id);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const spec = (charts && charts.length > 0
    ? charts.find((c) => c.id === activeId) ?? charts[0]
    : ADSORPTION_CHARTS.find((c) => c.id === activeId) ?? ADSORPTION_CHARTS[0]);

  useEffect(() => {
    let cancelled = false;
    let instance: { destroy: () => void } | null = null;

    (async () => {
      const { Chart, LineController, LineElement, PointElement, LinearScale, Filler, Tooltip } =
        await import('chart.js');
      if (cancelled || !canvasRef.current) return;

      Chart.register(LineController, LineElement, PointElement, LinearScale, Filler, Tooltip);

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      instance = new Chart(canvasRef.current, buildConfig(spec) as any);
    })();

    return () => {
      cancelled = true;
      instance?.destroy();
    };
  }, [spec]);

  const pending = spec.series.length === 0;

  return (
    <div className="border border-line bg-paper-raised">
      <div className="flex flex-col border-b border-line sm:flex-row sm:items-stretch sm:justify-between">
        <div className="no-scrollbar flex overflow-x-auto" role="group" aria-label="Select chart">
          {(charts && charts.length > 0 ? charts : ADSORPTION_CHARTS).map((chart) => {
            const selected = chart.id === activeId;
            return (
              <button
                key={chart.id}
                type="button"
                onClick={() => setActiveId(chart.id)}
                aria-pressed={selected}
                className={`relative whitespace-nowrap px-4 py-3.5 font-mono text-[0.625rem] uppercase tracking-[0.1em] transition-colors sm:px-5 ${
                  selected
                    ? 'bg-paper-deep text-forest-800'
                    : 'text-muted hover:bg-paper-deep/50 hover:text-forest-700'
                }`}
              >
                {chart.method}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-0.5 ${selected ? 'bg-forest-700' : 'bg-transparent'}`}
                />
              </button>
            );
          })}
        </div>
        <div className="flex items-center gap-2 border-t border-line px-4 py-3 sm:border-l sm:border-t-0">
          <span className="h-1.5 w-1.5 rounded-full bg-pending" aria-hidden="true" />
          <span className="font-mono text-[0.5625rem] uppercase tracking-[0.1em] text-pending">
            {spec.series.length} plotted series
          </span>
        </div>
      </div>

      <div className="p-4 sm:p-6">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-display text-[1.05rem] font-medium tracking-[-0.02em] text-ink">
            {spec.title}
          </h3>
          <span className="font-mono text-[0.5625rem] uppercase tracking-[0.1em] text-muted">
            Chart.js · {KIND_LABEL[spec.kind]}
          </span>
        </div>

        <div className="grid-paper relative border border-line bg-paper p-2">
          <div className="relative h-[300px] sm:h-[360px]">
            <canvas
              ref={canvasRef}
              role="img"
              aria-label={`${spec.title}. ${spec.series.length > 0 ? `${spec.series.length} plotted series from submitted paper data.` : 'No verified dataset is available, so the chart is empty.'}`}
            >
              {spec.title}. {spec.series.length > 0 ? `${spec.series.length} plotted series from submitted paper data.` : 'No verified dataset is available, so the chart is empty.'}
            </canvas>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <p className="max-w-[52ch] text-[0.75rem] leading-relaxed text-ink-soft">{spec.note}</p>
          <p className="shrink-0 font-mono text-[0.5625rem] uppercase leading-relaxed tracking-[0.08em] text-muted">
            {pending
              ? 'Axes without verified scale'
              : 'Axes scaled to plotted values'}
          </p>
        </div>

        <p className="sr-only" aria-live="polite">
          {pending
            ? `${spec.title} selected. No verified data points.`
            : `${spec.title} selected. ${spec.series.length} plotted series.`}
        </p>
      </div>
    </div>
  );
}
