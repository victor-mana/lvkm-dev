"use client";

import { useState, type FormEvent } from "react";

export function IntakeForm() {
  const [status, setStatus] = useState("");
  const [brief, setBrief] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();

    const lines = [
      `Name: ${get("name")}`,
      `Work email: ${get("email")}`,
      get("company") ? `Company: ${get("company")}` : null,
      "",
      get("process"),
    ]
      .filter((line): line is string => line !== null)
      .join("\n");

    setBrief(lines);
    try {
      await navigator.clipboard.writeText(lines);
      setStatus("Brief copied to your clipboard. Direct form delivery is not connected on this site yet.");
    } catch {
      setStatus("Brief prepared below. Direct form delivery is not connected on this site yet.");
    }
  }

  return (
    <form className="intake" onSubmit={onSubmit}>
      <div className="two">
        <div className="f">
          <label htmlFor="cf-name">Name</label>
          <input id="cf-name" name="name" autoComplete="name" maxLength={120} required />
        </div>
        <div className="f">
          <label htmlFor="cf-email">Work email</label>
          <input id="cf-email" name="email" type="email" autoComplete="email" maxLength={200} required />
        </div>
      </div>
      <div className="f">
        <label htmlFor="cf-company">Company (optional)</label>
        <input id="cf-company" name="company" autoComplete="organization" maxLength={160} />
      </div>
      <div className="f">
        <label htmlFor="cf-process">The process</label>
        <textarea
          id="cf-process"
          name="process"
          maxLength={4000}
          required
          placeholder="Every morning someone copies supplier emails into our order sheet, then chases missing delivery dates by hand."
        />
      </div>
      <div className="form-foot">
        <span className="small muted">Prepares a plain-text brief you can copy. Direct form delivery is not connected on this site yet.</span>
        <button className="btn primary" type="submit">
          Copy process brief <span className="arr" aria-hidden="true">→</span>
        </button>
      </div>
      {status && (
        <p role="status" className="status">
          {status}
        </p>
      )}
      {brief && (
        <pre className="brief-out" aria-label="Prepared process brief">
          {brief}
        </pre>
      )}
    </form>
  );
}
