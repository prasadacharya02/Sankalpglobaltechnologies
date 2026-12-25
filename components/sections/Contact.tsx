import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { RevealText } from "@/components/ui/RevealText";
import { LineReveal } from "@/components/ui/LineReveal";
import { ContactForm } from "@/components/contact/ContactForm";
import { InstagramIcon } from "@/components/ui/Icons";
import { Marquee } from "@/components/ui/Marquee";
import { site } from "@/lib/site";

const details = [
  {
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    icon: "mail" as const,
    external: false,
  },
  {
    label: "Instagram",
    value: site.instagramHandle,
    href: site.instagramUrl,
    icon: "instagram" as const,
    external: true,
  },
  {
    label: "Based in",
    value: site.location,
    href: null,
    icon: "location" as const,
    external: false,
  },
];

export function Contact() {
  return (
    <section id="contact" className="grain relative overflow-hidden border-t border-bone/10 py-20 md:py-28 lg:py-36">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-x-0 bottom-0 h-[36rem] bg-[radial-gradient(70%_100%_at_50%_120%,rgba(226,205,171,0.1),transparent_68%)]" />
        <div className="grid-lines absolute inset-0 opacity-40 [mask-image:linear-gradient(to_top,black,transparent_75%)]" />
      </div>

      <div className="shell relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left: invitation */}
          <div className="lg:col-span-5">
            <p className="meta text-bone/80">06 — Contact</p>

            <RevealText
              as="h2"
              text={"HAVE AN IDEA?\nLET'S *BUILD* IT."}
              className="display-lg mt-5 uppercase text-bone"
              stagger={0.07}
            />

            <LineReveal className="mt-7 max-w-md text-sm leading-relaxed text-fog md:text-base">
              Tell us what you are working on. We will reply with honest thoughts on scope,
              timeline and the best way forward — whether or not we end up working together.
            </LineReveal>

            <ul className="mt-10 space-y-0 divide-y divide-bone/10 border-y border-bone/10">
              {details.map((detail) => (
                <li key={detail.label}>
                  {detail.href ? (
                    <a
                      href={detail.href}
                      {...(detail.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group flex items-center justify-between gap-4 py-5 transition-colors"
                    >
                      <span className="flex items-center gap-4">
                        <span className="flex size-9 items-center justify-center rounded-full border border-bone/15 text-bone/60 transition-colors group-hover:border-bone/45 group-hover:text-bone">
                          {detail.icon === "mail" ? (
                            <Mail className="size-4" aria-hidden="true" />
                          ) : (
                            <InstagramIcon className="size-4" />
                          )}
                        </span>
                        <span className="flex flex-col">
                          <span className="text-[0.55rem] font-medium uppercase tracking-[0.2em] text-ash">
                            {detail.label}
                          </span>
                          <span className="mt-1 text-sm text-bone/85 transition-colors group-hover:text-bone">
                            {detail.value}
                          </span>
                        </span>
                      </span>
                      <ArrowUpRight
                        className="size-4 text-bone/55 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-bone"
                        aria-hidden="true"
                      />
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 py-5">
                      <span className="flex size-9 items-center justify-center rounded-full border border-bone/15 text-bone/60">
                        <MapPin className="size-4" aria-hidden="true" />
                      </span>
                      <span className="flex flex-col">
                        <span className="text-[0.55rem] font-medium uppercase tracking-[0.2em] text-ash">
                          {detail.label}
                        </span>
                        <span className="mt-1 text-sm text-bone/85">{detail.value}</span>
                      </span>
                    </div>
                  )}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex items-start gap-3">
              <span className="status-dot mt-1.5 size-1.5 shrink-0 rounded-full bg-flare" aria-hidden="true" />
              <p className="text-[0.7rem] leading-relaxed text-ash">
                {site.availability} · Typical reply time 1–2 business days.
              </p>
            </div>
          </div>

          {/* Right: form */}
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="relative border border-bone/12 bg-charcoal/60 p-6 backdrop-blur-sm md:p-10">
              <div className="mb-8 flex items-end justify-between gap-4 border-b border-bone/10 pb-5">
                <div>
                  <h3 className="font-display text-[1.1rem] font-normal uppercase tracking-[0.02em] text-bone">
                    Project brief
                  </h3>
                  <p className="mt-1 text-[0.6rem] text-ash">
                    Fields marked <span className="text-lime">*</span> are required.
                  </p>
                </div>
                <span className="hidden shrink-0 font-display text-[0.58rem] uppercase tracking-[0.2em] text-bone/55 sm:block">
                  Step 01 / 01
                </span>
              </div>

              <ContactForm />
            </div>
          </div>
        </div>
      </div>

      <div className="relative mt-20 border-y border-bone/8 py-4 md:mt-28">
        <Marquee
          items={["Have an idea?", "Let's build it", "From idea to impact", site.email]}
          duration={40}
          itemClassName="text-lg font-display uppercase tracking-[0.16em] text-bone/55 md:text-xl"
        />
      </div>
    </section>
  );
}
