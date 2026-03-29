import { Award, MapPinned, MessageCircleHeart, ShieldCheck } from "lucide-react";

import { clinic, credibilityPoints, trustStats } from "@/lib/site-data";

export function TrustStrip() {
  return (
    <section className="border-b border-white/60 bg-white/45">
      <div className="section-shell grid gap-8 py-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div>
          <p className="eyebrow">Trusted First Impression</p>
          <h2 className="mt-4 font-serif text-3xl text-ink sm:text-4xl">
            A calm, credible practice designed to help people feel safe reaching out.
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {trustStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-[1.75rem] border border-white/70 bg-white/80 p-5 shadow-card"
              >
                <p className="text-sm uppercase tracking-[0.2em] text-ink/45">
                  {stat.label}
                </p>
                <p className="mt-2 font-serif text-3xl text-ink">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="section-card p-6 sm:p-8">
          <div className="grid gap-5">
            {[
              { icon: Award, title: "Thoughtful professional support" },
              { icon: ShieldCheck, title: "Confidential and non-judgmental" },
              { icon: MessageCircleHeart, title: "Warm communication from inquiry to session" },
              { icon: MapPinned, title: `${clinic.locationLabel}` },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex gap-4">
                  <div className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-mist text-sage">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-base font-semibold text-ink">{item.title}</p>
                    <p className="mt-1 text-sm leading-7 text-ink/66">
                      {credibilityPoints[index]}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
