"use client";

import { useState, type FormEvent } from "react";

// No backend yet: the form opens the visitor's mail app with the details filled in.
const INBOX = "lvk.victorymindset@gmail.com";

export function IntakeForm() {
  const [opened, setOpened] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const subject = `Workflow: ${get("company") || get("name")}`;
    const body = [`Name: ${get("name")}`, `Email: ${get("email")}`, `Company: ${get("company")}`, "", get("process")].join("\n");
    window.location.href = `mailto:${INBOX}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <form className="intake" onSubmit={onSubmit}>
      <div className="two">
        <div className="f">
          <label htmlFor="cf-name">Name</label>
          <input id="cf-name" name="name" autoComplete="name" required />
        </div>
        <div className="f">
          <label htmlFor="cf-email">Work email</label>
          <input id="cf-email" name="email" type="email" autoComplete="email" required />
        </div>
      </div>
      <div className="f">
        <label htmlFor="cf-company">Company (optional)</label>
        <input id="cf-company" name="company" autoComplete="organization" />
      </div>
      <div className="f">
        <label htmlFor="cf-process">The process</label>
        <textarea
          id="cf-process"
          name="process"
          required
          placeholder="Every morning someone copies supplier emails into our order sheet, then chases missing delivery dates by hand."
        />
      </div>
      <div className="form-foot">
        <span className="small muted">
          Goes to my inbox. I read every one. Or write to <span className="select">{INBOX}</span>
        </span>
        <button className="btn primary" type="submit">
          Send workflow <span className="arr" aria-hidden="true">→</span>
        </button>
      </div>
      {opened && (
        <p role="status" className="status">
          Your mail app should open with this filled in. If it did not, copy the address above.
        </p>
      )}
    </form>
  );
}
