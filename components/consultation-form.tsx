"use client";

import { FormEvent, useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

import { clinic } from "@/lib/site-data";

export function ConsultationForm() {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const body = encodeURIComponent(
      [
        "Hello Mindfulness, I would like to request a consultation.",
        "",
        `Name: ${form.get("name")}`,
        `Phone: ${form.get("phone")}`,
        `Email: ${form.get("email")}`,
        `Preferred session: ${form.get("sessionType")}`,
        `Concern: ${form.get("concern")}`,
        `Preferred date/time: ${form.get("preferredDate")}`,
        `Message: ${form.get("message")}`,
      ].join("\n"),
    );

    window.location.href = `https://wa.me/919173815242?text=${body}`;
    setSubmitted(true);
    event.currentTarget.reset();
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_0.84fr]">
      <form
        className="rounded-[2rem] border border-white/70 bg-white/82 p-6 shadow-soft sm:p-8"
        onSubmit={onSubmit}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Name" name="name" placeholder="Your full name" />
          <Field label="Phone" name="phone" placeholder="Your contact number" />
          <Field label="Email" name="email" type="email" placeholder="Your email address" />
          <SelectField
            label="Preferred session"
            name="sessionType"
            options={["Online session", "In-person session", "Not sure yet"]}
          />
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <SelectField
            label="Primary concern"
            name="concern"
            options={[
              "Anxiety / stress",
              "Relationship concerns",
              "Burnout / work stress",
              "Student support",
              "Low mood / grief",
              "Other",
            ]}
          />
          <Field
            label="Preferred date / time"
            name="preferredDate"
            placeholder="Best day and time"
            icon={CalendarDays}
          />
        </div>

        <div className="mt-4">
          <label className="mb-2 block text-sm font-semibold text-ink/72" htmlFor="message">
            Brief message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            placeholder="Tell us a little about what feels difficult right now."
            className="w-full rounded-[1.5rem] border border-clay/35 bg-parchment px-4 py-4 text-sm text-ink outline-none transition placeholder:text-ink/35 focus:border-sage focus:bg-white"
          />
        </div>

        <button
          type="submit"
          className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-ink px-6 py-4 text-sm font-semibold text-white transition hover:bg-ink/92"
        >
          Request Consultation
        </button>
        <p className="mt-4 text-xs leading-6 text-ink/52">
          Submitting opens WhatsApp with your inquiry prefilled so the conversation
          can begin quickly and with less friction.
        </p>
        {submitted ? (
          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-sage/12 px-4 py-2 text-sm font-medium text-sage">
            <CheckCircle2 className="h-4 w-4" />
            Your WhatsApp inquiry draft has been prepared.
          </div>
        ) : null}
      </form>

      <div className="flex flex-col gap-4">
        <ContactCard
          icon={MessageCircle}
          title="WhatsApp inquiry"
          content="For a quick, low-pressure first step."
          href={clinic.whatsappHref}
          action="Start WhatsApp"
        />
        <ContactCard
          icon={Phone}
          title="Call the practice"
          content={clinic.phoneDisplay}
          href={clinic.phoneHref}
          action="Call now"
        />
        <div className="rounded-[2rem] border border-white/70 bg-[linear-gradient(160deg,rgba(255,255,255,0.9),rgba(244,238,228,0.92))] p-6 shadow-card">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-white">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.22em] text-ink/45">
                Practice location
              </p>
              <p className="mt-3 text-base leading-8 text-ink/72">{clinic.address}</p>
              <a
                href={clinic.mapsHref}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-3 text-sm font-semibold text-ink transition hover:-translate-y-0.5"
              >
                Open in Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  name,
  placeholder,
  type = "text",
  icon: Icon,
}: {
  label: string;
  name: string;
  placeholder: string;
  type?: string;
  icon?: React.ComponentType<{ className?: string }>;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-ink/72" htmlFor={name}>
        {label}
      </label>
      <div className="relative">
        {Icon ? (
          <Icon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/35" />
        ) : null}
        <input
          id={name}
          name={name}
          type={type}
          required
          placeholder={placeholder}
          className="w-full rounded-[1.5rem] border border-clay/35 bg-parchment px-4 py-4 text-sm text-ink outline-none transition placeholder:text-ink/35 focus:border-sage focus:bg-white"
        />
      </div>
    </div>
  );
}

function SelectField({
  label,
  name,
  options,
}: {
  label: string;
  name: string;
  options: string[];
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-ink/72" htmlFor={name}>
        {label}
      </label>
      <select
        id={name}
        name={name}
        required
        className="w-full rounded-[1.5rem] border border-clay/35 bg-parchment px-4 py-4 text-sm text-ink outline-none transition focus:border-sage focus:bg-white"
        defaultValue={options[0]}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

function ContactCard({
  icon: Icon,
  title,
  content,
  href,
  action,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  content: string;
  href: string;
  action: string;
}) {
  return (
    <div className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-card">
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mist text-rosewood">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.22em] text-ink/45">{title}</p>
          <p className="mt-3 text-base leading-8 text-ink/72">{content}</p>
          <a
            href={href}
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-parchment px-4 py-3 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-white"
          >
            {action}
          </a>
        </div>
      </div>
    </div>
  );
}
