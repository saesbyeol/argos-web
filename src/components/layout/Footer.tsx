import Link from "next/link";
import { shared } from "@/content/sr/shared";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { MeanderMotif } from "@/components/ui/MeanderMotif";

export function Footer() {
  const year = new Date().getFullYear();
  const copyright = shared.footer.copyright.replace("${year}", String(year));

  return (
    <footer className="relative mt-32 bg-[color:var(--bg-inverse)] text-[color:var(--ink-on-inverse)] grain-overlay grain-overlay--inverse">
      {/* Hairline meander along the top — the only explicitly Greek motif in the chrome */}
      <div className="absolute inset-x-0 -top-px h-8 overflow-hidden text-[color:var(--accent-secondary)]">
        <MeanderMotif className="h-full opacity-[0.18]" repeats={28} />
      </div>

      <div className="container-editorial relative grid gap-14 pt-24 pb-14 md:grid-cols-12">
        {/* Column 1 — brand + tagline + contacts */}
        <div className="md:col-span-5 flex flex-col gap-5">
          <Eyebrow tone="inverse">{shared.company.legalName}</Eyebrow>
          <p className="max-w-[36ch] font-[var(--font-display)] text-[1.4rem] leading-[1.25]">
            {shared.footer.tagline}
          </p>
          <address className="not-italic text-[0.9rem] text-[color:var(--ink-on-inverse)]/75 leading-[1.7]">
            {shared.company.address.street}
            <br />
            {shared.company.address.postalCode} {shared.company.address.city}
            <br />
            {shared.company.address.country}
          </address>
          <div className="text-[0.9rem]">
            <a
              className="block py-0.5 hover:text-[color:var(--accent-secondary)]"
              href={`mailto:${shared.company.contacts.emailGeneral}`}
            >
              {shared.company.contacts.emailGeneral}
            </a>
            {shared.company.contacts.phones.map((phone) => (
              <a
                key={phone}
                className="block py-0.5 text-[color:var(--ink-on-inverse)]/80 hover:text-[color:var(--accent-secondary)]"
                href={`tel:${phone.replace(/\s+/g, "")}`}
              >
                {phone}
              </a>
            ))}
          </div>
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-[0.8rem] text-[color:var(--ink-on-inverse)]/65">
            {shared.company.hours.map((row) => (
              <div key={row.days} className="contents">
                <dt className="font-[var(--font-mono)] uppercase tracking-[0.12em] text-[0.7rem]">
                  {row.days}
                </dt>
                <dd>{row.hours}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Columns 2–4 — link groups */}
        <div className="md:col-span-7 grid gap-10 sm:grid-cols-3">
          {shared.footer.sections.map((section) => (
            <div key={section.heading} className="flex flex-col gap-3">
              <Eyebrow tone="inverse" className="text-[color:var(--accent-secondary)]">
                {section.heading}
              </Eyebrow>
              <ul className="flex flex-col gap-2 text-[0.92rem]">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[color:var(--ink-on-inverse)]/85 hover:text-[color:var(--accent-secondary)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="container-editorial relative flex flex-col gap-3 border-t border-[color:var(--ink-on-inverse)]/10 py-6 md:flex-row md:items-center md:justify-between">
        <p className="text-[0.78rem] text-[color:var(--ink-on-inverse)]/55">{copyright}</p>
        <p className="font-[var(--font-mono)] text-[0.7rem] uppercase tracking-[0.18em] text-[color:var(--ink-on-inverse)]/45">
          {/* TODO(content): matični broj (MBR) i PIB — klijent da potvrdi. */}
          MBR: 00000000 · PIB: 000000000
        </p>
      </div>
    </footer>
  );
}
