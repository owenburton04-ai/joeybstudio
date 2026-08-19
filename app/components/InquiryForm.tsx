"use client";

import { useState } from "react";

const FORM_ACTION =
  "https://docs.google.com/forms/d/e/1FAIpQLSfAJeiA1eS0xTNpA8A_BWY_3a_jSx4oj0PPjcU8mZ68EGE3rg/formResponse";

// Field entry IDs pulled from Joey's live Google Form. If he ever edits the
// form's questions, these need to be re-extracted from the viewform HTML.
const ENTRY = {
  name: "entry.1889613020",
  phone: "entry.516765955",
  date: "entry.194140485",
  location: "entry.647885936",
  budget: "entry.297281254",
};

export default function InquiryForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">(
    "idle"
  );

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const body = new URLSearchParams();
    body.set(ENTRY.name, String(data.get("name") ?? ""));
    body.set(ENTRY.phone, String(data.get("phone") ?? ""));
    body.set(ENTRY.location, String(data.get("location") ?? ""));
    body.set(ENTRY.budget, String(data.get("budget") ?? ""));

    const date = String(data.get("date") ?? "");
    const [year, month, day] = date.split("-");
    if (year && month && day) {
      body.set(`${ENTRY.date}_year`, year);
      body.set(`${ENTRY.date}_month`, month);
      body.set(`${ENTRY.date}_day`, day);
    }

    setStatus("sending");
    try {
      await fetch(FORM_ACTION, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      setStatus("done");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="form-success">
        <h3>Thank you!</h3>
        <p>
          Your inquiry is in. Joey will reach out within 48 hours with
          availability and pricing.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-field">
        <label htmlFor="name">Your name</label>
        <input id="name" name="name" type="text" required autoComplete="name" />
      </div>
      <div className="form-field">
        <label htmlFor="phone">Phone number</label>
        <input id="phone" name="phone" type="tel" required autoComplete="tel" />
      </div>
      <div className="form-field">
        <label htmlFor="date">Wedding date</label>
        <input id="date" name="date" type="date" required />
      </div>
      <div className="form-field">
        <label htmlFor="location">Wedding location</label>
        <input
          id="location"
          name="location"
          type="text"
          required
          placeholder="Venue, city, or 'still deciding'"
        />
      </div>
      <div className="form-field">
        <label htmlFor="budget">Videography budget</label>
        <input id="budget" name="budget" type="text" required />
      </div>
      <button className="btn" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Send inquiry"}
      </button>
      {status === "error" && (
        <p className="form-status">
          Something went wrong. Email Joey directly at joeyballard40@gmail.com
        </p>
      )}
    </form>
  );
}
