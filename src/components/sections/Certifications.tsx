import { ArrowUpRight, Award, CalendarDays } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { certifications } from "@/content/profile";
import { externalLinkProps } from "@/lib/links";

export function Certifications() {
  return (
    <section id="certifications" aria-labelledby="certifications-title" className="page-gutter py-14 md:py-20">
      <div className="flex flex-col gap-8 md:gap-10">
        <SectionHeading
          kicker="certifications"
          titleId="certifications-title"
          description={`${certifications.length} credentials so far, from Anthropic's Claude Academy, OpenAI Academy and MongoDB University.`}
        >
          Licenses &amp; <span className="font-serif font-normal text-accent italic">certifications</span>
        </SectionHeading>

        <ul className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 xl:grid-cols-3 min-[112rem]:grid-cols-4">
          {certifications.map((certification, index) => (
            <li key={certification.title}>
              <Reveal className="h-full" delay={(index % 3) * 0.08}>
                <SpotlightCard as="article" className="flex h-full flex-col gap-5 p-6 md:p-7">
                  <Award aria-hidden="true" className="absolute top-5 right-5 size-6 text-accent/25" />

                  <div className="flex items-start gap-4 pr-8">
                    <span className="icon-tile flex size-14 shrink-0 items-center justify-center rounded-xl border border-line-strong">
                      <Logo name={certification.issuerLogo} isMono={certification.isIssuerLogoMono} className="size-7 text-paper" />
                    </span>
                    <div className="flex min-w-0 flex-col gap-1">
                      <h3 className="font-display text-lg leading-snug font-semibold md:text-xl">{certification.title}</h3>
                      <p className="text-sm text-muted">{certification.issuer}</p>
                    </div>
                  </div>

                  <p className="inline-flex items-center gap-2 font-mono text-xs text-accent">
                    <CalendarDays aria-hidden="true" className="size-4" />
                    Issued {certification.issued}
                    {certification.expires && <span className="text-muted">· Expires {certification.expires}</span>}
                  </p>

                  {certification.credentialUrl && (
                    <div className="mt-auto flex flex-col gap-2 border-t border-line pt-4">
                      <a
                        href={certification.credentialUrl}
                        {...externalLinkProps(certification.credentialUrl)}
                        className="group inline-flex min-h-11 items-center gap-1 self-start text-sm font-medium text-accent transition-colors hover:text-paper"
                      >
                        View credential
                        <span className="sr-only"> for {certification.title} (opens in a new tab)</span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </a>
                      {certification.credentialId && (
                        <p className="font-mono text-[11px] break-all text-muted">Credential ID: {certification.credentialId}</p>
                      )}
                    </div>
                  )}
                </SpotlightCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
