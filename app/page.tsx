import {
  BadgeCheck,
  Check,
  HeartHandshake,
  MapPin,
  ShieldCheck,
} from "lucide-react";

import { AnimatedSection } from "@/components/animated-section";
import { ConsultationForm } from "@/components/consultation-form";
import { IssueCard, ResourceCard, ServiceCard, TestimonialCard } from "@/components/cards";
import { FAQAccordion } from "@/components/faq-accordion";
import { FloatingContactBar } from "@/components/floating-contact-bar";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { SeoSchema } from "@/components/seo-schema";
import { SectionHeading } from "@/components/section-heading";
import { TrustStrip } from "@/components/trust-strip";
import { Button } from "@/components/ui/button";
import {
  benefits,
  clinic,
  delayReasons,
  faqs,
  issues,
  processSteps,
  reassurancePoints,
  resources,
  safetyPromises,
  services,
  sessionModes,
  shouldSeekHelp,
  testimonials,
} from "@/lib/site-data";

export default function Home() {
  return (
    <main className="overflow-hidden">
      <SeoSchema />
      <Navbar />
      <Hero />
      <TrustStrip />

      <AnimatedSection id="about">
        <div className="grid gap-10 lg:grid-cols-[0.94fr_1.06fr] lg:items-center">
          <div className="section-card overflow-hidden">
            <div className="grid h-full gap-0 lg:grid-cols-[0.92fr_1.08fr]">
              <div className="bg-[linear-gradient(180deg,#e7efe6,#f5ede4)] p-8">
                <div className="flex h-full min-h-[380px] flex-col justify-between rounded-[2rem] border border-white/70 bg-[linear-gradient(160deg,rgba(255,255,255,0.7),rgba(255,255,255,0.25))] p-6">
                  <div className="flex items-center gap-3">
                    <span className="eyebrow">Warm professional presence</span>
                  </div>
                  <div className="mx-auto flex h-48 w-48 items-center justify-center rounded-full bg-white/70 shadow-card">
                    <div className="relative h-28 w-28 rounded-full bg-[#e7c9b0]">
                      <div className="absolute left-1/2 top-16 h-24 w-28 -translate-x-1/2 rounded-[40px] bg-[#f4ebdf]" />
                      <div className="absolute left-1/2 top-1 h-14 w-24 -translate-x-1/2 rounded-t-full bg-[#5b4c45]" />
                    </div>
                  </div>
                  <div>
                    <p className="font-serif text-3xl text-ink">{clinic.name}</p>
                    <p className="mt-2 text-sm uppercase tracking-[0.22em] text-ink/45">
                      Compassionate counseling practice
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-8">
                <p className="eyebrow">About the practice</p>
                <h2 className="mt-5 font-serif text-4xl text-ink">
                  A steady, human space for people carrying more than they can comfortably hold.
                </h2>
                <p className="mt-5 text-base leading-8 text-ink/72">
                  Mindfulness is built around the belief that emotional support should
                  feel safe, respectful, and genuinely personalized. Whether someone
                  is coming for anxiety, relationship strain, burnout, grief, student
                  stress, or a difficult life season, the approach stays grounded in
                  care, clarity, and emotional dignity.
                </p>
                <p className="mt-4 text-base leading-8 text-ink/72">
                  The practice brings together warmth and structure so clients feel
                  heard as human beings, not handled like a case file. That is often
                  what helps people begin opening up, especially when therapy feels
                  unfamiliar or emotionally intimidating at first.
                </p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {[
                    "Integrative, client-centered support",
                    "Thoughtful care for first-time therapy clients",
                    "Safe for vulnerable, emotionally overloaded moments",
                    "Built to feel warm, calm, and deeply respectful",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 rounded-2xl bg-parchment px-4 py-3 text-sm font-medium text-ink/72"
                    >
                      <Check className="mt-0.5 h-4 w-4 flex-none text-sage" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="rounded-[2rem] bg-ink px-6 py-7 text-white shadow-soft">
              <p className="text-sm uppercase tracking-[0.22em] text-white/60">
                Therapy philosophy
              </p>
              <p className="mt-4 text-xl leading-9 text-white/85">
                Healing begins when people feel safe enough to tell the truth about
                what life has been feeling like inside.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-card">
                <p className="text-sm uppercase tracking-[0.22em] text-ink/45">
                  Professional approach
                </p>
                <p className="mt-4 text-base leading-8 text-ink/72">
                  A thoughtful counseling practice grounded in empathy,
                  confidentiality, emotional safety, and a client-centered way of
                  working with real-life concerns.
                </p>
              </div>
              <div className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-card">
                <p className="text-sm uppercase tracking-[0.22em] text-ink/45">
                  Why this work matters
                </p>
                <p className="mt-4 text-base leading-8 text-ink/72">
                  Because many people look composed on the outside while quietly
                  struggling inside, and they deserve support that feels both skilled
                  and deeply humane.
                </p>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection id="issues" className="pt-4">
        <SectionHeading
          eyebrow="Who I Help"
          title="Support for the concerns people often try to carry alone for too long."
          description="Designed for adults, students, couples, parents, and professionals who feel stretched, emotionally tired, disconnected, or stuck in patterns that keep repeating."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {issues.map((issue) => (
            <IssueCard key={issue.title} {...issue} />
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection id="services">
        <SectionHeading
          eyebrow="Services"
          title="Carefully designed therapy offerings for real-life emotional needs."
          description="Each service is positioned to reduce friction, make the next step feel clearer, and help visitors quickly identify the support that fits them best."
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection id="process">
        <div className="rounded-[2.25rem] border border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.72),rgba(243,236,227,0.92))] p-6 shadow-soft sm:p-8 lg:p-10">
          <SectionHeading
            eyebrow="How Therapy Works"
            title="A simple, reassuring process that makes starting therapy feel less overwhelming."
            description="This section is designed to reduce hesitation. It answers the quiet fears many first-time clients have before they make contact."
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-4">
            {processSteps.map((step) => (
              <div
                key={step.step}
                className="rounded-[1.9rem] border border-white/70 bg-white/82 p-6 shadow-card"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-rosewood">
                  Step {step.step}
                </p>
                <h3 className="mt-4 font-serif text-3xl text-ink">{step.title}</h3>
                <p className="mt-4 text-sm leading-7 text-ink/68">{step.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection>
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[2rem] bg-white/82 p-6 shadow-card sm:p-8">
            <SectionHeading
              eyebrow="When Should You Seek Help?"
              title="If life feels heavier than it looks from the outside, support may already be a wise next step."
              description="Therapy can be helpful long before things reach a breaking point. Many people begin simply because they are tired of coping alone."
            />
            <div className="mt-8 grid gap-3">
              {shouldSeekHelp.map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-3 rounded-2xl bg-parchment px-4 py-4 text-sm leading-7 text-ink/72"
                >
                  <BadgeCheck className="mt-1 h-4 w-4 flex-none text-sage" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] bg-ink p-6 text-white shadow-soft sm:p-8">
            <p className="eyebrow bg-white/10 text-white">Online vs In-Person</p>
            <h2 className="mt-5 font-serif text-4xl text-white">
              Choose the format that feels most comfortable, practical, and private.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-white/72">
              The website supports both local conversion and broader reach by
              clearly explaining each session option.
            </p>
            <div className="mt-8 grid gap-4">
              {sessionModes.map((mode) => {
                const Icon = mode.icon;
                return (
                  <div
                    key={mode.title}
                    className="rounded-[1.8rem] border border-white/10 bg-white/8 p-5"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/12 text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-serif text-3xl text-white">{mode.title}</h3>
                        <p className="mt-3 text-sm leading-7 text-white/72">
                          {mode.copy}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection>
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="rounded-[2rem] border border-white/70 bg-[linear-gradient(180deg,rgba(143,111,112,0.93),rgba(111,88,89,0.94))] p-6 text-white shadow-soft sm:p-8">
            <p className="eyebrow bg-white/12 text-white">Why People Delay Therapy</p>
            <h2 className="mt-5 font-serif text-4xl">
              Most people hesitate for deeply human reasons, not because they do not need support.
            </h2>
            <div className="mt-8 grid gap-3">
              {delayReasons.map((reason) => (
                <div
                  key={reason}
                  className="rounded-2xl border border-white/12 bg-white/8 px-4 py-3 text-sm leading-7 text-white/78"
                >
                  {reason}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/70 bg-white/82 p-6 shadow-card sm:p-8">
            <p className="eyebrow">Gentle Reassurance</p>
            <h2 className="mt-5 font-serif text-4xl text-ink">
              You do not have to be at your limit before reaching out.
            </h2>
            <div className="mt-8 grid gap-4">
              {reassurancePoints.map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-3 rounded-2xl bg-parchment px-4 py-4"
                >
                  <HeartHandshake className="mt-1 h-5 w-5 flex-none text-sage" />
                  <p className="text-sm leading-7 text-ink/72">{point}</p>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Button href="#consultation">Speak with Mindfulness</Button>
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection>
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-[2rem] border border-white/70 bg-white/82 p-6 shadow-card sm:p-8">
            <SectionHeading
              eyebrow="Possible Benefits"
              title="What clients often begin to gain through steady therapeutic support."
              description="The goal is not perfection. It is a healthier emotional foundation that helps people think more clearly, respond more gently, and feel more grounded in everyday life."
            />
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-start gap-3 rounded-2xl bg-parchment px-4 py-4 text-sm leading-7 text-ink/72"
                >
                  <Check className="mt-1 h-4 w-4 flex-none text-sage" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] bg-[linear-gradient(180deg,rgba(231,239,230,0.95),rgba(255,255,255,0.9))] p-6 shadow-soft sm:p-8">
            <p className="eyebrow">Safe Space & Confidentiality</p>
            <h2 className="mt-5 font-serif text-4xl text-ink">
              A counseling experience designed to feel private, respectful, and emotionally safe.
            </h2>
            <div className="mt-8 grid gap-4">
              {safetyPromises.map((promise) => (
                <div
                  key={promise}
                  className="flex items-start gap-3 rounded-2xl border border-white/70 bg-white/72 px-4 py-4"
                >
                  <ShieldCheck className="mt-1 h-5 w-5 flex-none text-sage" />
                  <p className="text-sm leading-7 text-ink/72">{promise}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection id="testimonials">
        <SectionHeading
          eyebrow="Client Experience"
          title="Social proof that feels discreet, respectful, and trust-building."
          description="Testimonials are presented with emotional warmth and professional restraint so the brand still feels high-end and credible."
          align="center"
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.name} {...testimonial} />
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection>
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="rounded-[2rem] border border-white/70 bg-white/82 p-6 shadow-card sm:p-8">
            <p className="eyebrow">Local Trust</p>
            <h2 className="mt-5 font-serif text-4xl text-ink">
              Serving clients in Indore and supporting online consultations beyond the city.
            </h2>
            <p className="mt-5 text-base leading-8 text-ink/72">
              This local visibility section supports trust, referrals, and search
              relevance for people looking for a counselor near Silicon City,
              Indore. It also reassures visitors that online support remains
              available when in-person sessions are not practical.
            </p>
            <div className="mt-6 flex items-start gap-3 rounded-[1.75rem] bg-parchment px-4 py-4">
              <MapPin className="mt-1 h-5 w-5 flex-none text-rosewood" />
              <p className="text-sm leading-7 text-ink/72">{clinic.address}</p>
            </div>
          </div>

          <div className="grid gap-5">
            {resources.map((resource) => (
              <ResourceCard key={resource.title} {...resource} />
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection id="faq">
        <div className="grid gap-10 lg:grid-cols-[0.84fr_1.16fr]">
          <div>
            <SectionHeading
              eyebrow="FAQ"
              title="Answers that remove uncertainty and make booking feel easier."
              description="This section is built to reduce friction around privacy, fit, process, and practical questions that often delay inquiries."
            />
            <div className="mt-8 rounded-[2rem] bg-ink p-6 text-white shadow-soft">
              <p className="text-sm uppercase tracking-[0.22em] text-white/62">
                Prefer to ask directly?
              </p>
              <p className="mt-4 text-lg leading-8 text-white/78">
                Reach out by call or WhatsApp if a quick conversation would help you
                decide whether therapy feels right.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href={clinic.phoneHref} variant="secondary">
                  Call Now
                </Button>
                <Button href={clinic.whatsappHref}>WhatsApp</Button>
              </div>
            </div>
          </div>
          <FAQAccordion items={faqs} />
        </div>
      </AnimatedSection>

      <AnimatedSection id="consultation">
        <div className="rounded-[2.25rem] border border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.86),rgba(244,236,228,0.95))] p-6 shadow-soft sm:p-8 lg:p-10">
          <SectionHeading
            eyebrow="Book Consultation"
            title="Take the first step in a way that feels manageable."
            description="This contact section is intentionally strong on conversion, with multiple low-friction ways to enquire: appointment form, WhatsApp, phone, email, and location support."
          />
          <div className="mt-10">
            <ConsultationForm />
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="pb-24">
        <div className="rounded-[2.2rem] bg-ink px-6 py-10 text-center text-white shadow-soft sm:px-10">
          <p className="eyebrow bg-white/10 text-white">Final invitation</p>
          <h2 className="mt-5 font-serif text-4xl sm:text-5xl">
            You do not have to carry everything alone.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/78 sm:text-lg">
            Support is available when you are ready. One conversation can be the
            beginning of more clarity, steadiness, and relief.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Button href="#consultation" className="bg-white text-ink hover:bg-parchment">
              Book Consultation
            </Button>
            <Button
              href={clinic.whatsappHref}
              variant="ghost"
              className="border-white/20 text-white hover:bg-white/10 hover:text-white"
            >
              WhatsApp Inquiry
            </Button>
          </div>
        </div>
      </AnimatedSection>

      <Footer />
      <FloatingContactBar />
    </main>
  );
}
