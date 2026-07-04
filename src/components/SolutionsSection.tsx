import { BriefcaseBusiness } from "lucide-react";
import { solutions } from "@/lib/data";
import { Container } from "./Container";
import { SectionLabel, SectionText, SectionTitle } from "./SectionLabel";

export function SolutionsSection() {
  return (
    <section id="solucoes" className="w-full overflow-hidden bg-white py-8 sm:py-10 lg:py-14">
      <Container>
        <SectionLabel label="SOLUÇÕES" />
        <SectionTitle className="max-w-4xl text-brand-dark">
          Soluções para estruturar a aprendizagem dentro da empresa
        </SectionTitle>
        <SectionText className="mt-3 max-w-3xl text-brand-gray sm:mt-4">
          Oferecemos uma gama completa de serviços para transformar
          conhecimento em desempenho.
        </SectionText>

        <div className="mt-6 grid gap-3 sm:mt-8 sm:gap-4 md:grid-cols-2 xl:grid-cols-3 lg:mt-12 lg:gap-6">
          {solutions.map((solution) => (
            <article
              key={solution.number}
              className="min-w-0 rounded-[15px] border border-[#dbdbdb] bg-white px-4 pb-5 pt-4 sm:px-6 sm:pb-6 sm:pt-5 lg:px-8 lg:pb-8 lg:pt-6"
            >
              <span className="text-xl font-bold text-brand-green/40 sm:text-2xl lg:text-[28px]">
                {solution.number}
              </span>
              <div className="mx-auto my-4 flex size-12 items-center justify-center rounded-[10px] bg-brand-green/15 sm:my-5 sm:size-14 lg:my-6 lg:size-[70px]">
                <BriefcaseBusiness className="size-7 text-brand-green sm:size-8 lg:size-11" />
              </div>
              <h3 className="text-center text-base font-bold text-brand-dark sm:text-lg lg:text-xl">
                {solution.title}
              </h3>
              <p className="mt-2 text-center text-sm text-brand-dark/74 sm:mt-3 sm:text-base lg:text-lg">
                {solution.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
