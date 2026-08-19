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

const fields = [
  { name: "name", label: "Your name", type: "text", autoComplete: "name" },
  { name: "phone", label: "Phone number", type: "tel", autoComplete: "tel" },
  { name: "date", label: "Wedding date", type: "date" },
  {
    name: "location",
    label: "Wedding location",
    type: "text",
    placeholder: "Venue, city, or still deciding",
  },
  {
    name: "budget",
    label: "Videography budget",
    type: "text",
    placeholder: "A range is fine",
  },
] as const;

export default function InquiryForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">(
    "idle",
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
      <div className="border-champagne-soft border px-8 py-16 text-center">
        <p className="font-display text-champagne text-4xl italic">
          Thank you
        </p>
        <p className="text-espresso-soft mx-auto mt-6 max-w-sm text-sm leading-relaxed">
          Your inquiry is in. I will reach out within 48 hours with availability
          and pricing.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-9">
      {fields.map((field) => (
        <div key={field.name}>
          <label htmlFor={field.name} className="label text-espresso-soft">
            {field.label}
          </label>
          <input
            id={field.name}
            name={field.name}
            type={field.type}
            required
            className="field mt-3"
            autoComplete={"autoComplete" in field ? field.autoComplete : undefined}
            placeholder={"placeholder" in field ? field.placeholder : undefined}
          />
        </div>
      ))}

      <button
        type="submit"
        disabled={status === "sending"}
        className="label border-espresso/40 hover:bg-espresso hover:text-ivory mt-4 border px-9 py-4 transition-colors duration-500 disabled:opacity-50"
      >
        {status === "sending" ? "Sending..." : "Send inquiry →"}
      </button>

      {status === "error" && (
        <p className="text-espresso-soft text-sm">
          Something went wrong. Email me directly at joeyballard40@gmail.com
        </p>
      )}
    </form>
  );
}
