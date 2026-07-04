import { stats } from "@/lib/data";
import { Container } from "./Container";
import { SectionLabel, SectionText, SectionTitle } from "./SectionLabel";

const statOffsets = ["", "lg:ml-6", "lg:ml-12"] as const;

export function InstitutionalSection() {
  return (
    <section className="w-full overflow-hidden bg-brand-blue py-8 sm:py-10 lg:py-14">
      <Container className="grid gap-6 sm:gap-8 lg:grid-cols-2 lg:items-start lg:gap-16">
        <div className="min-w-0">
          <SectionLabel label="FORÇA INSTITUCIONAL" variant="white" />
          <SectionTitle className="text-white">
            A força educacional de um ecossistema empresarial
          </SectionTitle>
          <div className="mt-4 space-y-3 sm:mt-6 sm:space-y-4">
            <SectionText className="text-white">
              A Planos Academy nasce conectada à trajetória do Instituto Planos,
              consultoria empresarial com atuação em estratégia, desenvolvimento
              humano, empreendedorismo, governança, liderança e acompanhamento
              de resultados.
            </SectionText>
            <SectionText className="text-white">
              Essa conexão permite que as soluções educacionais sejam
              construídas com visão prática de negócio e não apenas como
              plataforma de cursos.
            </SectionText>
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-2.5 sm:gap-3 lg:gap-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`flex min-w-0 items-center gap-3 rounded-[15px] border border-white/30 px-4 py-3 sm:gap-4 sm:px-5 sm:py-4 lg:gap-6 lg:px-8 lg:py-6 ${statOffsets[index]}`}
            >
              <span className="shrink-0 text-2xl font-extrabold text-white sm:text-3xl lg:text-[44px]">
                {stat.value}
              </span>
              <span className="min-w-0 text-sm text-white sm:text-base lg:text-2xl">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
