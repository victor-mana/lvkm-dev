"use client";

import { useState, type FormEvent } from "react";

type Status = {
  kind: "idle" | "submitting" | "done" | "error";
  message: string;
};

export function IntakeForm({ canSubmit }: { canSubmit: boolean }) {
  const [status, setStatus] = useState<Status>({ kind: "idle", message: "" });
  const [brief, setBrief] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? "").trim();

    const payload = {
      name: get("name"),
      email: get("email"),
      company: get("company"),
      process: get("process"),
      website: get("website"),
    };

    if (!canSubmit) {
      const lines = [
        `Name: ${payload.name}`,
        `Work email: ${payload.email}`,
        payload.company ? `Company: ${payload.company}` : null,
        "",
        payload.process,
      ]
        .filter((line): line is string => line !== null)
        .join("\n");
      setBrief(lines);
      try {
        await navigator.clipboard.writeText(lines);
        setStatus({
          kind: "done",
          message: "Brief copied to your clipboard. Direct form delivery is not connected on this site yet.",
        });
      } catch {
        setStatus({
          kind: "done",
          message: "Brief prepared below. Direct form delivery is not connected on this site yet.",
        });
      }
      return;
    }

    setStatus({ kind: "submitting", message: "" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        setStatus({ kind: "error", message: err.error || "Could not send right now. Please try again later." });
        return;
      }
      form.reset();
      setStatus({ kind: "done", message: "Received. Your process note has been submitted." });
    } catch {
      setStatus({ kind: "error", message: "Network error. Please try again." });
    }
  }

  return (
    <form className="intake" onSubmit={onSubmit}>
      <div className="hp" aria-hidden="true">
        <label htmlFor="cf-website">Website</label>
        <input id="cf-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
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
        <span className="small muted">
          {canSubmit
            ? "Sent directly through the site contact endpoint. Share only a sanitized sample."
            : "Prepares a plain-text brief you can copy. Direct form delivery is not connected on this site yet."}
        </span>
        <button className="btn primary" type="submit" disabled={status.kind === "submitting"}>
          {canSubmit ? (status.kind === "submitting" ? "Sending..." : "Send the process") : "Copy process brief"}{" "}
          <span className="arr" aria-hidden="true">→</span>
        </button>
      </div>
      {status.message && (
        <p role="status" className={status.kind === "error" ? "status error" : "status"}>
          {status.message}
        </p>
      )}
      {brief && !canSubmit && (
        <pre className="brief-out" aria-label="Prepared process brief">
          {brief}
        </pre>
      )}
    </form>
  );
}
