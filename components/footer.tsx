import Link from "next/link";

import { clinic, footerLinks } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="border-t border-white/60 bg-[#f5eee7]">
      <div className="section-shell grid gap-10 py-10 lg:grid-cols-[1fr_0.85fr_0.85fr]">
        <div>
          <p className="font-serif text-4xl text-ink">{clinic.name}</p>
          <p className="mt-2 text-sm uppercase tracking-[0.22em] text-ink/48">
            {clinic.nativeName}
          </p>
          <p className="mt-5 max-w-md text-sm leading-7 text-ink/68">
            A calm, confidential counseling practice in Indore supporting people
            through anxiety, stress, emotional overwhelm, relationship concerns,
            grief, burnout, and life transitions.
          </p>
        </div>

        <div>
          <p className="text-sm uppercase tracking-[0.22em] text-ink/45">Quick links</p>
          <div className="mt-5 grid gap-3">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-ink/72 transition hover:text-ink"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm uppercase tracking-[0.22em] text-ink/45">Contact</p>
          <div className="mt-5 grid gap-3 text-sm leading-7 text-ink/68">
            <a href={clinic.phoneHref} className="font-semibold text-ink transition hover:text-rosewood">
              {clinic.phoneDisplay}
            </a>
            <a href={clinic.mapsHref} target="_blank" rel="noreferrer" className="transition hover:text-rosewood">
              {clinic.address}
            </a>
            <p>Sessions are available by prior appointment.</p>
            <p>Privacy and practice information can be shared during inquiry.</p>
            <p>Terms of service can be added when the final legal copy is ready.</p>
            <p>Mental health support does not replace emergency care. In crisis, contact local emergency services immediately.</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/70">
        <div className="section-shell py-4 text-sm text-ink/55">
          © {new Date().getFullYear()} {clinic.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
