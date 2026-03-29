import { BadgeCheck, MapPin, ShieldCheck, Star } from "lucide-react";

import { Button } from "@/components/ui/button";
import { clinic } from "@/lib/site-data";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/50 bg-hero-glow"
    >
      <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white/60 to-transparent" />
      <div className="section-shell relative grid gap-12 py-16 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-24">
        <div className="max-w-2xl">
          <div className="mb-6 flex flex-wrap items-center gap-3 text-sm text-ink/72">
            <span className="eyebrow">Online & In-Person Sessions Available</span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/65 px-3 py-1 text-sm font-medium">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              {clinic.rating} ({clinic.reviews} reviews)
            </span>
          </div>

          <h1 className="font-serif text-5xl leading-[0.95] text-ink sm:text-6xl lg:text-7xl">
            Therapy that feels calm, human, and safe from the very first step.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-ink/74 sm:text-xl">
            Mindfulness offers warm, confidential counseling support for anxiety,
            overthinking, stress, relationship challenges, burnout, grief, and
            life transitions in Indore and online.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button href="#consultation" className="px-6 py-3.5">
              Book Consultation
            </Button>
            <Button
              href={clinic.whatsappHref}
              variant="secondary"
              className="px-6 py-3.5"
            >
              WhatsApp Inquiry
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap gap-3 text-sm text-ink/72">
            {[
              "Confidential",
              "Compassionate",
              "Evidence-informed",
              "LGBTQ+ friendly",
            ].map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/70 px-4 py-2"
              >
                <ShieldCheck className="h-4 w-4 text-sage" />
                {item}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-6 text-sm font-medium text-ink/62">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-rosewood" />
              {clinic.locationLabel}
            </span>
            <span className="inline-flex items-center gap-2">
              <BadgeCheck className="h-4 w-4 text-sage" />
              Trusted local counseling practice
            </span>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -left-6 top-10 h-24 w-24 rounded-full bg-sage/25 blur-2xl" />
          <div className="absolute right-0 top-0 h-36 w-36 rounded-full bg-rosewood/20 blur-3xl" />
          <div className="section-card relative overflow-hidden p-5 sm:p-6">
            <div className="soft-grid absolute inset-0 opacity-40" />
            <div className="relative grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="rounded-[2rem] bg-gradient-to-br from-white via-[#f5eee6] to-[#e8efe8] p-6 shadow-card">
                <div className="flex h-full min-h-[360px] flex-col justify-between rounded-[1.6rem] border border-white/60 bg-[linear-gradient(160deg,rgba(255,255,255,0.78),rgba(255,255,255,0.24))] p-6">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-white/85 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-rosewood">
                      Emotionally safe care
                    </span>
                    <span className="rounded-full bg-sage/15 px-3 py-1 text-sm font-semibold text-sage">
                      New clients welcome
                    </span>
                  </div>

                  <div className="mx-auto flex h-52 w-52 items-center justify-center rounded-full border border-white/80 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.95),rgba(210,199,184,0.72))] shadow-soft">
                    <div className="relative">
                      <div className="absolute -left-8 top-10 h-20 w-20 rounded-full bg-white/45 blur-lg" />
                      <div className="relative h-36 w-28 rounded-[45%] bg-gradient-to-b from-[#7e6257] to-[#493d38]" />
                      <div className="absolute left-1/2 top-12 h-24 w-24 -translate-x-1/2 rounded-full bg-[#e8cdb7]" />
                      <div className="absolute left-1/2 top-[7.3rem] h-20 w-28 -translate-x-1/2 rounded-[38px] bg-[#f2e7da]" />
                    </div>
                  </div>

                  <div>
                    <p className="font-serif text-3xl text-ink">{clinic.name}</p>
                    <p className="mt-1 text-sm uppercase tracking-[0.25em] text-ink/55">
                      {clinic.role} • Indore
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <div className="rounded-[1.75rem] bg-white/85 p-5 shadow-card">
                  <p className="text-sm uppercase tracking-[0.22em] text-ink/45">
                    Why clients reach out
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {[
                      "Anxiety",
                      "Burnout",
                      "Overthinking",
                      "Relationship stress",
                      "Low mood",
                      "Life transitions",
                    ].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-mist px-3 py-2 text-sm font-medium text-ink/72"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-[1.75rem] bg-ink p-5 text-white shadow-soft">
                  <p className="text-sm uppercase tracking-[0.22em] text-white/65">
                    First-time therapy friendly
                  </p>
                  <p className="mt-3 text-lg leading-8 text-white/82">
                    You do not need to know exactly what to say. We begin with a
                    calm conversation and move at a pace that feels manageable.
                  </p>
                </div>

                <div className="rounded-[1.75rem] bg-white/85 p-5 shadow-card">
                  <p className="text-sm uppercase tracking-[0.22em] text-ink/45">
                    Contact
                  </p>
                  <a
                    href={clinic.phoneHref}
                    className="mt-3 block font-serif text-3xl text-ink transition hover:text-rosewood"
                  >
                    {clinic.phoneDisplay}
                  </a>
                  <p className="mt-2 text-sm leading-7 text-ink/64">
                    {clinic.address}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
