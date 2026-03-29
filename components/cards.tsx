import { ArrowRight, LucideIcon, Quote } from "lucide-react";

import { Button } from "@/components/ui/button";

export function IssueCard({
  title,
  copy,
  icon: Icon,
}: {
  title: string;
  copy: string;
  icon: LucideIcon;
}) {
  return (
    <div className="group rounded-[1.9rem] border border-white/70 bg-white/80 p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-soft">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mist text-sage transition group-hover:bg-sage group-hover:text-white">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="mt-5 font-serif text-3xl text-ink">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-ink/68">{copy}</p>
    </div>
  );
}

export function ServiceCard({
  title,
  copy,
  outcome,
}: {
  title: string;
  copy: string;
  outcome: string;
}) {
  return (
    <div className="flex h-full flex-col rounded-[2rem] border border-white/70 bg-white/82 p-6 shadow-card">
      <div className="inline-flex w-fit rounded-full bg-mist px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-rosewood">
        Therapy Offering
      </div>
      <h3 className="mt-5 font-serif text-3xl text-ink">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-ink/68">{copy}</p>
      <p className="mt-4 rounded-2xl bg-parchment px-4 py-3 text-sm font-medium leading-7 text-ink/72">
        {outcome}
      </p>
      <div className="mt-6">
        <Button href="#consultation" variant="secondary" className="w-full">
          Enquire About This
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

export function TestimonialCard({
  name,
  title,
  quote,
}: {
  name: string;
  title: string;
  quote: string;
}) {
  return (
    <div className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-card">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-serif text-3xl text-ink">{name}</p>
          <p className="text-sm text-ink/54">{title}</p>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mist text-rosewood">
          <Quote className="h-5 w-5" />
        </div>
      </div>
      <p className="mt-5 text-base leading-8 text-ink/72">“{quote}”</p>
    </div>
  );
}

export function ResourceCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-[2rem] border border-white/70 bg-white/75 p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-soft">
      <p className="eyebrow">Resource Preview</p>
      <h3 className="mt-5 font-serif text-3xl text-ink">{title}</h3>
      <p className="mt-4 text-sm leading-7 text-ink/68">{description}</p>
      <button
        type="button"
        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink transition hover:text-rosewood"
      >
        Read when published
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}
