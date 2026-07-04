import { Button } from "./Button";
import { Container } from "./Container";
import { SectionText } from "./SectionLabel";

export function CtaSection() {
  return (
    <section id="contato" className="w-full overflow-hidden bg-brand-green py-8 sm:py-10 lg:py-14">
      <Container size="narrow" className="text-center">
        <h2 className="text-xl font-semibold leading-snug text-white sm:text-3xl sm:leading-tight lg:text-[55px]">
          Sua empresa precisa transformar conhecimento em desempenho?
        </h2>
        <SectionText className="mx-auto mt-4 max-w-3xl font-semibold text-white sm:mt-6 lg:text-xl">
          Converse com um consultor da Planos Academy e descubra como estruturar
          uma solução de educação corporativa alinhada à estratégia, cultura e
          aos desafios reais do seu negócio.
        </SectionText>

        <div className="mx-auto mt-6 flex w-full min-w-0 flex-col gap-2.5 sm:mt-8 sm:gap-3 lg:mt-12 lg:max-w-3xl lg:flex-row lg:justify-center lg:gap-4">
          <div className="w-full min-w-0 lg:flex-1">
            <Button href="https://wa.me/" variant="blue">
              Falar com consultor via WhatsApp
            </Button>
          </div>
          <div className="w-full min-w-0 lg:flex-1">
            <Button href="tel:" variant="outline">
              Ligar para Planos Academy
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
