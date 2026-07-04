import Image from "next/image";
import { Container } from "./Container";
import { SectionLabel, SectionText, SectionTitle } from "./SectionLabel";

export function AboutSection() {
  return (
    <section className="w-full overflow-hidden bg-white py-8 sm:py-10 lg:py-14">
      <Container className="grid items-center gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-16">
        <div className="min-w-0">
          <SectionLabel label="SOBRE NÓS" />
          <SectionTitle className="text-brand-dark">
            O que é a Planos Academy
          </SectionTitle>
          <div className="mt-4 space-y-3 sm:mt-6 sm:space-y-4">
            <SectionText className="text-brand-gray">
              A Planos Academy é a unidade de educação corporativa vinculada ao
              ecossistema do Instituto Planos. Atuamos na estruturação,
              implantação e acompanhamento de soluções educacionais para
              empresas, integrando estratégia, plataformas digitais e conteúdos
              de aprendizagem.
            </SectionText>
            <SectionText className="text-brand-gray">
              Mais do que oferecer cursos, ajudamos empresas a construir
              sistemas de aprendizagem conectados aos seus desafios reais.
            </SectionText>
          </div>
        </div>

        <div className="h-48 w-full max-w-full overflow-hidden rounded-bl-[40px] sm:h-64 sm:rounded-bl-[80px] lg:h-[388px] lg:rounded-bl-[150px]">
          <Image
            src="/images/about.jpg"
            alt="Profissional em ambiente de aprendizagem"
            width={581}
            height={388}
            className="h-full w-full object-cover"
          />
        </div>
      </Container>
    </section>
  );
}
