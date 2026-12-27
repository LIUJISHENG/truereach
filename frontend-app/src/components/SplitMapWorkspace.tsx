import { useCallback, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { cn } from './ui';

export interface SplitMapWorkspaceProps {
  defaultRatio?: number;
  minRatio?: number;
  maxRatio?: number;
  map: ReactNode;
  analysis: ReactNode;
  className?: string;
}

/**
 * Resizable Split Map Workspace (inspired by poly_vanguard_new SplitMapWorkspace):
 * - Left interactive AntV L7 map pane (`width: ${ratio}%`)
 * - Interactive 12px drag handle (`col-resize`, Cobalt Blue highlight, double-click reset, keyboard arrows)
 * - Right analysis sidebar (`flex-1`)
 */
export function SplitMapWorkspace({
  defaultRatio = 55,
  minRatio = 38,
  maxRatio = 68,
  map,
  analysis,
  className,
}: SplitMapWorkspaceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [ratio, setRatio] = useState<number>(defaultRatio);
  const [dragging, setDragging] = useState(false);

  const clamp = useCallback(
    (val: number) => Math.min(maxRatio, Math.max(minRatio, Math.round(val * 10) / 10)),
    [minRatio, maxRatio],
  );

  const onPointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      e.preventDefault();
      const target = e.currentTarget;
      target.setPointerCapture(e.pointerId);
      setDragging(true);

      const onMove = (ev: PointerEvent) => {
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect || rect.width <= 0) return;
        const next = ((ev.clientX - rect.left) / rect.width) * 100;
        setRatio(clamp(next));
      };

      const onUp = () => {
        setDragging(false);
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onUp);
      };

      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onUp);
    },
    [clamp],
  );

  const onKeyDown = useCallback(
    (e: KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setRatio((r) => clamp(r - 2.5));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setRatio((r) => clamp(r + 2.5));
      } else if (e.key === 'Home') {
        e.preventDefault();
        setRatio(defaultRatio);
      }
    },
    [clamp, defaultRatio],
  );

  return (
    <div
      ref={containerRef}
      className={cn(
        'flex min-h-0 flex-1 overflow-hidden bg-[#F6F7F9] p-2.5',
        dragging && 'cursor-col-resize select-none',
        className,
      )}
    >
      <section
        aria-label="空间地图工作区"
        style={{ width: `${ratio}%` }}
        className="no-print relative min-w-0 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-xs"
      >
        {map}
      </section>

      <div
        role="separator"
        aria-orientation="vertical"
        aria-label="拖动调整地图与分析面板宽度（双击复位）"
        aria-valuenow={Math.round(ratio)}
        aria-valuemin={minRatio}
        aria-valuemax={maxRatio}
        tabIndex={0}
        data-dragging={dragging ? 'true' : 'false'}
        title="拖动调整左右分栏宽度 · 双击复位"
        onPointerDown={onPointerDown}
        onDoubleClick={() => setRatio(defaultRatio)}
        onKeyDown={onKeyDown}
        className="tr-split-divider no-print"
      />

      <section
        aria-label="客研分析工作区"
        className="print-full flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs"
      >
        {analysis}
      </section>
    </div>
  );
}
