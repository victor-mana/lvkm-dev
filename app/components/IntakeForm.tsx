"use client";

import { useState, type FormEvent } from "react";

// No backend yet: the form opens the visitor's mail app with the details filled in.
// The inbox is put together only on submit, so the address is never printed on the page.
const inbox = () => ["lvk.victorymindset", ["gmail", "com"].join(".")].join("@");

export function IntakeForm() {
  const [opened, setOpened] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const subject = `Process: ${get("company") || get("name")}`;
    const body = [`Name: ${get("name")}`, `Email: ${get("email")}`, `Company: ${get("company")}`, "", get("process")].join("\n");
    window.location.href = `mailto:${inbox()}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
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
        <span className="small muted">Opens your email app with this filled in. Nothing is sent until you press send there.</span>
        <button className="btn primary" type="submit">
          Send the process <span className="arr" aria-hidden="true">→</span>
        </button>
      </div>
      {opened && (
        <p role="status" className="status">
          Your email app should now be open with the message ready. If nothing opened, this device has no email app set up; try from one that does.
        </p>
      )}
    </form>
  );
}
