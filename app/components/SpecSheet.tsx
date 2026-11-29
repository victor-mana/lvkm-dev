"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { VIEW_H, VIEW_W, type Sheet } from "../data/sheets";
import { Schematic } from "./Schematic";

const pct = (v: number, total: number) => `${((v / total) * 100).toFixed(3)}%`;

export function SpecSheet({ sheet }: { sheet: Sheet }) {
  const [active, setActive] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const { rect, figure } = sheet;
  const draw = reduce
    ? {}
    : {
        initial: { pathLength: 0 },
        whileInView: { pathLength: 1 },
        viewport: { once: true, amount: 0.35 },
      };

  return (
    <article className="spec" aria-labelledby={`sheet-${sheet.id}`}>
      <div className="sheet-head">
        <div className="sheet-head-copy">
          <p className="label">{sheet.kicker}</p>
          <h3 id={`sheet-${sheet.id}`} className="display sheet-title">
            {sheet.name}
          </h3>
          <p className="muted">{sheet.summary}</p>
        </div>
        <div className="sheet-meta">
          <span className="chip">{sheet.status}</span>
          <span className="small muted">{sheet.stack}</span>
          {sheet.link && (
            <a className="small strong" href={sheet.link.href}>
              {sheet.link.label}
            </a>
          )}
        </div>
      </div>

      <div className="sheet">
        <svg className="leaders" viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} preserveAspectRatio="none" aria-hidden="true">
          {sheet.callouts.map((c, i) => {
            const on = active === c.key ? " is-on" : "";
            return (
              <g key={c.key}>
                <motion.path
                  className={`leader${on}`}
                  d={c.path}
                  {...draw}
                  transition={{ duration: 0.9, delay: 0.1 * i, ease: [0.2, 0.7, 0.2, 1] }}
                />
                <circle className={`tick${on}`} cx={c.tickX} cy={c.labelY} r={3} />
              </g>
            );
          })}
        </svg>

        <div
          className={`fig${sheet.tall ? " tall" : ""}${figure.kind === "schematic" ? " schematic" : ""}`}
          style={
            {
              left: pct(rect.x, VIEW_W),
              top: pct(rect.y, VIEW_H),
              width: pct(rect.w, VIEW_W),
              height: pct(rect.h, VIEW_H),
              "--ar": `${rect.w} / ${rect.h}`,
            } as React.CSSProperties
          }
        >
          {figure.kind === "image" && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={figure.src} alt={figure.alt} loading="lazy" decoding="async" />
          )}
          {figure.kind === "schematic" && <Schematic name={figure.name} />}
          {figure.kind === "pending" && (
            <div className="pending">
              <div>
                <b>{figure.title}</b>
                {figure.text}
              </div>
            </div>
          )}
          {sheet.callouts.map((c) => (
            <span
              key={c.key}
              className={`mk${active === c.key ? " is-on" : ""}`}
              style={{ left: `${c.markerX}%`, top: `${c.markerY}%` }}
              aria-hidden="true"
              onMouseEnter={() => setActive(c.key)}
              onMouseLeave={() => setActive(null)}
            >
              {c.n}
            </span>
          ))}
        </div>

        <ol className="lbls">
          {sheet.callouts.map((c) => (
            <li
              key={c.key}
              className={`lbl ${c.side}${active === c.key ? " is-on" : ""}`}
              style={{
                top: pct(c.labelY, VIEW_H),
                left: c.side === "L" ? "0%" : pct(930, VIEW_W),
                width: pct(270, VIEW_W),
              }}
              onMouseEnter={() => setActive(c.key)}
              onMouseLeave={() => setActive(null)}
            >
              <h4>
                <span className="k num">{c.n}</span>
                <span>{c.title}</span>
              </h4>
              <p>{c.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </article>
  );
}
