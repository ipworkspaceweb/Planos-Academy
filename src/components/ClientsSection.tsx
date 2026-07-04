import Image from "next/image";
import { clientLogos } from "@/lib/data";
import { Container } from "./Container";
import { SectionLabel, SectionTitle } from "./SectionLabel";

export function ClientsSection() {
  return (
    <section className="w-full overflow-hidden bg-white py-8 sm:py-10 lg:py-14">
      <Container>
        <SectionLabel label="CONFIANÇA" />
        <SectionTitle className="max-w-2xl text-brand-dark">
          Empresas que confiam na Planos Academy
        </SectionTitle>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-6 md:grid-cols-3 lg:mt-12 lg:gap-8 xl:grid-cols-6">
          {clientLogos.map((logo, index) => (
            <div
              key={logo}
              className="flex h-16 items-center justify-center sm:h-20 lg:h-28 xl:h-[148px]"
            >
              <Image
                src={logo}
                alt={`Cliente parceiro ${index + 1}`}
                width={148}
                height={148}
                className="max-h-full w-auto max-w-full object-contain grayscale transition-all hover:grayscale-0"
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
