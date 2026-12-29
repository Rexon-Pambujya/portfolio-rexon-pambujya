import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import Reveal from "@/components/motion/Reveal";
import MagneticButton from "@/components/motion/MagneticButton";
import RichText from "@/components/common/RichText";
import { profile } from "@/content/profile";
import { services } from "@/content/services";

function List({ heading, items }) {
  return (
    <div>
      <h3 className="mb-4 font-mono text-[0.625rem] uppercase tracking-wider text-muted-foreground">
        {heading}
      </h3>
      <ul className="space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base">
            <Check size={16} className="mt-1 shrink-0 text-primary" aria-hidden />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Services() {
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(
    services.cta.subject
  )}`;

  return (
    <section id="services" className="deck max-w-6xl scroll-mt-24 py-20 sm:py-28">
      <div className="container">
        <div className="grid gap-12 xl:grid-cols-[1.15fr_0.85fr] xl:gap-16">
          <Reveal from="left">
            <p className="eyebrow mb-3">{services.eyebrow}</p>
            <h2 className="section-title text-balance">{services.title}</h2>

            <div className="mt-5 flex flex-wrap gap-2">
              {services.price ? (
                <span className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 font-mono text-xs text-primary">
                  {services.price}
                </span>
              ) : null}
              <span className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted-foreground">
                {services.duration}
              </span>
            </div>

            <p className="subtitle mt-6 max-w-[60ch]">{services.pitch}</p>

            <ul className="mt-8 space-y-3 border-l border-primary/40 pl-5">
              {services.proof.map((line) => (
                <li key={line} className="text-sm text-muted-foreground sm:text-base">
                  <RichText>{line}</RichText>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-col gap-3 xs:flex-row">
              <MagneticButton>
                <Button asChild size="lg">
                  <a href={mailto} className="gap-2">
                    {services.cta.label}
                    <ArrowRight size={17} />
                  </a>
                </Button>
              </MagneticButton>
              <MagneticButton>
                <Button asChild variant="ghost" size="lg">
                  <Link href="/contact">Send a message</Link>
                </Button>
              </MagneticButton>
            </div>
          </Reveal>

          <Reveal
            from="right"
            delay={0.1}
            className="grid content-start gap-10 rounded-2xl border border-border bg-surface/50 p-6 sm:grid-cols-2 sm:p-8 xl:grid-cols-1"
          >
            <List heading="Good fits" items={services.fits} />
            <List heading="You get" items={services.deliverables} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
