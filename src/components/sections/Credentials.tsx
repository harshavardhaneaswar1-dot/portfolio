import { CredentialsExplorer } from "@/components/credentials/CredentialsExplorer";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Credentials() {
  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="relative bg-paper py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeading
            id="credentials-heading"
            index="04"
            eyebrow="Credentials"
            title={
              <>
                Ten credentials.
                <br />
                <span className="italic text-amber-deep">One place.</span>
              </>
            }
            description="Certificates, courses and job simulations — each with a preview and the original file. Filter by area and open any credential to inspect it."
          />
        </Reveal>

        <CredentialsExplorer />

        <p className="mt-8 max-w-3xl text-xs leading-relaxed text-ink/50">
          Only the IBM certificate carries a public verification link printed
          on the credential itself. Titles, dates and credential IDs follow the
          issued documents.
        </p>
      </div>
    </section>
  );
}
