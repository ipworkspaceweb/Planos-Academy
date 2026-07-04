import Image from "next/image";
import { platformFeatures } from "@/lib/data";
import { Button } from "./Button";
import { Container } from "./Container";
import { SectionLabel, SectionText, SectionTitle } from "./SectionLabel";

export function PlatformSection() {
  return (
    <section id="plataforma" className="w-full overflow-hidden bg-white py-8 sm:py-10 lg:py-14">
      <Container className="grid items-center gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-16">
        <div className="order-2 min-w-0 lg:order-1">
          <SectionLabel label="PLATAFORMA" />
          <SectionTitle className="text-brand-dark">
            Acesse nossos cursos e experiências digitais
          </SectionTitle>
          <div className="mt-4 space-y-3 sm:mt-6 sm:space-y-4">
            <SectionText className="text-brand-gray">
              Além das soluções corporativas sob medida, a Planos Academy
              disponibiliza cursos, trilhas e conteúdos digitais em sua
              plataforma de aprendizagem.
            </SectionText>
            <SectionText className="text-brand-gray">
              Explore um ambiente de aprendizagem integrado, com conteúdos
              estruturados, acompanhamento de progresso e suporte educacional.
            </SectionText>
          </div>

          <ul className="mt-4 space-y-1.5 sm:mt-6 sm:space-y-2">
            {platformFeatures.map((feature) => (
              <li
                key={feature}
                className="flex min-w-0 items-start gap-2.5 text-sm text-brand-gray sm:gap-3 sm:text-base lg:text-lg"
              >
                <span className="mt-1.5 size-2.5 shrink-0 rounded-full bg-brand-green sm:mt-2 sm:size-3" />
                <span className="min-w-0">{feature}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 w-full sm:mt-8 lg:max-w-[366px]">
            <Button href="#contato">Acessar plataforma de cursos</Button>
          </div>
        </div>

        <div className="order-1 h-48 w-full max-w-full overflow-hidden rounded-bl-[40px] sm:h-64 sm:rounded-bl-[80px] lg:order-2 lg:h-[589px] lg:rounded-bl-[150px]">
          <Image
            src="/images/platform.jpg"
            alt="Estudante acessando plataforma de cursos"
            width={552}
            height={589}
            className="h-full w-full object-cover"
          />
        </div>
      </Container>
    </section>
  );
}
