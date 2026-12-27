import { CredentialsExplorer } from "@/components/credentials/CredentialsExplorer";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Credentials() {
  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="relative isolate overflow-hidden bg-paper py-14 sm:py-20 lg:py-28"
    >
      <div
        className="aurora-blob aurora-drift-c -right-24 top-16 h-64 w-64 bg-amber/25 sm:h-[380px] sm:w-[380px]"
        aria-hidden="true"
      />
      <div
        className="aurora-blob aurora-drift-a -left-24 top-1/2 h-60 w-60 bg-aqua/20 sm:h-[320px] sm:w-[320px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeading
            id="credentials-heading"
            index="04"
            eyebrow="Credentials"
            title={
              <>
                Ten credentials.
                <br />
                <span className="text-gold-gradient-deep italic">One place.</span>
              </>
            }
            description="Certificates, courses and job simulations — each with a preview and the original file. Filter by area and open any credential to inspect it."
          />
        </Reveal>

        <CredentialsExplorer />

        <p className="mt-6 max-w-3xl text-[11.5px] leading-relaxed text-ink/65 sm:mt-8 sm:text-xs">
          Only the IBM certificate carries a public verification link printed
          on the credential itself. Titles, dates and credential IDs follow the
          issued documents.
        </p>
      </div>
    </section>
  );
}
