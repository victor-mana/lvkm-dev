"use client";

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import flowsJson from "../data/flows.json";

type Hot = { x: number; y: number; w: number; h: number };
type Step = {
  src: string;
  w: number;
  h: number;
  kind: string;
  alt: string;
  title: string;
  caption: string;
  hot?: Hot;
  fx?: number;
  fy?: number;
};
type Flow = { id: string; name: string; status: string; blurb: string; note?: string; steps: Step[] };

const flows = flowsJson as Flow[];

// On narrow screens a desktop capture is unreadable at full width, so the stage shows a zoomed window
// of it, centred on the step's point of interest. These numbers place that window.
const ZOOM = 2.2;
const WINDOW_RATIO = 0.86; // height / width of the zoomed window

function zoomVars(step: Step): CSSProperties {
  const fx = step.hot ? (step.hot.x + step.hot.w / 2) / 100 : (step.fx ?? 0.5);
  const fy = step.hot ? (step.hot.y + step.hot.h / 2) / 100 : (step.fy ?? 0.3);
  const ar = step.h / step.w;
  const shown = Math.min(1, WINDOW_RATIO / (ZOOM * ar)); // share of the image height the window shows
  const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
  const tx = clamp((0.5 / ZOOM - fx) * 100, -(1 - 1 / ZOOM) * 100, 0);
  const ty = clamp((shown / 2 - fy) * 100, -(1 - shown) * 100, 0);
  return {
    "--ar": `${step.w} / ${step.h}`,
    "--zar": `1 / ${Math.min(WINDOW_RATIO, ZOOM * ar).toFixed(3)}`,
    "--tx": `${tx.toFixed(2)}%`,
    "--ty": `${ty.toFixed(2)}%`,
  } as CSSProperties;
}

export function PreviewClicker() {
  const uid = useId();
  const [flowIdx, setFlowIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const drag = useRef<{ x: number; y: number } | null>(null);

  const flow = flows[flowIdx];
  const step = flow.steps[stepIdx];
  const last = stepIdx === flow.steps.length - 1;
  const nextStep = last ? null : flow.steps[stepIdx + 1];

  const go = useCallback((i: number) => setStepIdx(Math.max(0, Math.min(flows[flowIdx].steps.length - 1, i))), [flowIdx]);
  const next = () => (last ? setStepIdx(0) : go(stepIdx + 1));

  function pickFlow(i: number, focus = false) {
    const n = (i + flows.length) % flows.length;
    setFlowIdx(n);
    setStepIdx(0);
    if (focus) tabs.current[n]?.focus();
  }

  // Warm the next screen so a click swaps it without a blank frame.
  useEffect(() => {
    if (!nextStep || nextStep.src === step.src) return;
    const img = new Image();
    img.src = nextStep.src;
  }, [nextStep, step.src]);

  function onTabKey(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    if (e.key === "ArrowRight") pickFlow(i + 1, true);
    else if (e.key === "ArrowLeft") pickFlow(i - 1, true);
    else if (e.key === "Home") pickFlow(0, true);
    else if (e.key === "End") pickFlow(flows.length - 1, true);
    else return;
    e.preventDefault();
  }

  function onPanelKey(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === "ArrowRight") go(stepIdx + 1);
    else if (e.key === "ArrowLeft") go(stepIdx - 1);
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(flow.steps.length - 1);
    else return;
    e.preventDefault();
  }

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    drag.current = { x: e.clientX, y: e.clientY };
  }
  function onPointerUp(e: PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      go(stepIdx + (dx < 0 ? 1 : -1));
    } else if (Math.abs(dx) < 8 && Math.abs(dy) < 8 && !(e.target as HTMLElement).closest("button")) {
      if (!last) go(stepIdx + 1); // a plain tap or click on the screen moves on
    }
  }

  const panelId = `${uid}-panel`;

  return (
    <div className="pc">
      <div className="pc-tabs" role="tablist" aria-label="Projects">
        {flows.map((f, i) => (
          <button
            key={f.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            role="tab"
            type="button"
            id={`${uid}-tab-${f.id}`}
            aria-selected={i === flowIdx}
            aria-controls={panelId}
            tabIndex={i === flowIdx ? 0 : -1}
            className="pc-tab"
            onClick={() => pickFlow(i)}
            onKeyDown={(e) => onTabKey(e, i)}
          >
            {f.name}
          </button>
        ))}
      </div>

      <div className="pc-panel" role="tabpanel" id={panelId} aria-labelledby={`${uid}-tab-${flow.id}`} tabIndex={0} onKeyDown={onPanelKey}>
        <div className="pc-stage" data-kind={step.kind} onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
          <div className={`frame ${step.kind}`}>
            {step.kind === "browser" && (
              <div className="frame-bar" aria-hidden="true">
                <i />
                <i />
                <i />
                <span>{flow.name}</span>
              </div>
            )}
            <div className="pc-window" style={zoomVars(step)}>
              <div className="pc-canvas">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img key={step.src} src={step.src} alt={step.alt} width={step.w} height={step.h} draggable={false} decoding="async" />
                {step.hot && nextStep && (
                  <button
                    type="button"
                    className="pc-hot"
                    style={{ left: `${step.hot.x}%`, top: `${step.hot.y}%`, width: `${step.hot.w}%`, height: `${step.hot.h}%` }}
                    aria-label={`Next: ${nextStep.title}`}
                    onClick={() => go(stepIdx + 1)}
                  />
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="pc-side">
          <p className="pc-meta">
            <span className="chip">{flow.status}</span>
            <span className="pc-count num">
              {stepIdx + 1} / {flow.steps.length}
            </span>
          </p>
          <div className="pc-text" aria-live="polite">
            <h3 key={`${flow.id}-${stepIdx}`} className="pc-title">
              {step.title}
            </h3>
            <p>{step.caption}</p>
          </div>
          <div className="pc-nav">
            <button type="button" className="btn small" onClick={() => go(stepIdx - 1)} disabled={stepIdx === 0}>
              Back
            </button>
            <button type="button" className="btn small primary" onClick={next}>
              {last ? "Start over" : "Next"}
            </button>
            <ol className="pc-dots" aria-label="Steps">
              {flow.steps.map((s, i) => (
                <li key={s.title}>
                  <button type="button" aria-label={`Step ${i + 1}: ${s.title}`} aria-current={i === stepIdx ? "step" : undefined} onClick={() => go(i)} />
                </li>
              ))}
            </ol>
          </div>
          <p className="pc-note">{flow.note ?? flow.blurb}</p>
        </div>
      </div>
    </div>
  );
}
