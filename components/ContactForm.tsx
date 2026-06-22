"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Loader2, CheckCircle2 } from "lucide-react";
import Button from "./Button";
import { DESTINATION_OPTIONS, JOB_CATEGORY_OPTIONS } from "@/lib/data";

type Status = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: formData,
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-line bg-cream p-12 text-center">
        <CheckCircle2 size={40} className="text-teal" />
        <h3 className="mt-4 text-xl font-semibold">Application received</h3>
        <p className="mt-2 max-w-sm text-[15px] text-ink/65">
          Thank you for registering with BAHJA Manpower Company. Our support staff will call
          you back within 24 hours.
        </p>
        <Button className="mt-6" onClick={() => setStatus("idle")} variant="outline">
          Submit another application
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Full Name" htmlFor="fullName">
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            placeholder="e.g. Abebe Kebede"
            className="field"
          />
        </Field>
        <Field label="Phone Number" htmlFor="phone">
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            placeholder="09xx xxx xxx"
            className="field"
          />
        </Field>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Passport Size Photo" htmlFor="photo">
          <input id="photo" name="photo" type="file" accept="image/*" className="field-file" />
        </Field>
        <Field label="Passport Copy (Image/PDF)" htmlFor="passportCopy">
          <input
            id="passportCopy"
            name="passportCopy"
            type="file"
            accept="image/*,application/pdf"
            className="field-file"
          />
        </Field>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Target Destination Country" htmlFor="destination">
          <select id="destination" name="destination" required className="field" defaultValue="">
            <option value="" disabled>
              Select a country
            </option>
            {DESTINATION_OPTIONS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Desired Job Category" htmlFor="category">
          <select id="category" name="category" required className="field" defaultValue="">
            <option value="" disabled>
              Select a category
            </option>
            {JOB_CATEGORY_OPTIONS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Button type="submit" variant="primary" className="w-full" disabled={status === "loading"}>
        {status === "loading" ? (
          <>
            <Loader2 size={16} className="animate-spin" /> Submitting...
          </>
        ) : (
          "Submit My Information"
        )}
      </Button>

      {status === "error" && (
        <p className="text-sm text-coral">
          Something went wrong sending your application. Please try again or contact us
          directly on Telegram or WhatsApp.
        </p>
      )}
    </form>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-sm font-medium text-ink/80">
        {label}
      </label>
      {children}
    </div>
  );
}
