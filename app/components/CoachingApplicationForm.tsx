"use client";

import { FormEvent, useState } from "react";

const contactEmail = "chrisfennell28@hotmail.co.uk";

export default function CoachingApplicationForm() {
  const [status, setStatus] = useState("");

  const prepareApplication = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (field: string) => String(data.get(field) ?? "").trim();
    const subject = `Science In Performance coaching application — ${value("name")}`;
    const body = [
      "SCIENCE IN PERFORMANCE — COACHING APPLICATION",
      "",
      `Name: ${value("name")}`,
      `Email: ${value("email")}`,
      `Primary sport: ${value("sport")}`,
      `Current level: ${value("level")}`,
      `Main goal: ${value("goal")}`,
      `Target event: ${value("event") || "Not yet decided"}`,
      `Target event date: ${value("eventDate") || "Not yet decided"}`,
      `Training availability: ${value("availability")}`,
      `Preferred programme: ${value("programme")}`,
      `Preferred start: ${value("start") || "Flexible"}`,
      `Anything else Chris should know: ${value("notes") || "—"}`,
      "",
      "I would like to arrange a no-obligation coaching fit call.",
    ].join("\n");

    setStatus("Your email app is opening with the application prepared. Send that email to complete your application.");
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form className="application-form" onSubmit={prepareApplication}>
      <div className="form-heading">
        <span>Coaching application / 01</span>
        <strong>Tell Chris what you are working towards.</strong>
      </div>

      <div className="form-grid">
        <label><span>Name</span><input name="name" type="text" autoComplete="name" required /></label>
        <label><span>Email</span><input name="email" type="email" autoComplete="email" required /></label>
        <label>
          <span>Primary sport</span>
          <select name="sport" required defaultValue="">
            <option value="" disabled>Select your sport</option><option>Cycling</option><option>Running</option><option>Triathlon</option><option>Motorsport</option><option>Other endurance sport</option>
          </select>
        </label>
        <label>
          <span>Current level</span>
          <select name="level" required defaultValue="">
            <option value="" disabled>Select your current level</option><option>New or returning athlete</option><option>Developing / recreational</option><option>Competitive age-group</option><option>National level</option><option>International / professional</option>
          </select>
        </label>
        <label className="form-wide"><span>Main performance goal</span><textarea name="goal" rows={3} placeholder="What outcome matters most, and why now?" required /></label>
        <label><span>Target event</span><input name="event" type="text" placeholder="Event name, distance or challenge" /></label>
        <label><span>Target event date</span><input name="eventDate" type="date" /></label>
        <label><span>Weekly training availability</span><input name="availability" type="text" placeholder="e.g. 8–10 hours across 5 days" required /></label>
        <label>
          <span>Preferred programme</span>
          <select name="programme" required defaultValue="">
            <option value="" disabled>Select a programme</option><option>Performance Partnership — £220/month</option><option>Event Build — £120/month</option><option>Bespoke Training Block — from £125</option><option>I would like Chris to recommend one</option>
          </select>
        </label>
        <label><span>Preferred start</span><input name="start" type="text" placeholder="e.g. September 2026" /></label>
        <label className="form-wide"><span>Anything else Chris should know?</span><textarea name="notes" rows={3} placeholder="Keep this high level—detailed health and training information comes later." /></label>
      </div>

      <div className="form-submit-row">
        <p>Submitting prepares a structured email in your own email app. Detailed health and performance information is requested only after you decide to proceed.</p>
        <button className="button button-light" type="submit">Prepare application <span aria-hidden="true">↗</span></button>
      </div>
      {status ? <p className="form-status" role="status">{status}</p> : null}
    </form>
  );
}
