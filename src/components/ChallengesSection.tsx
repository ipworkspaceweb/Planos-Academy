import { BriefcaseBusiness } from "lucide-react";
import { challenges } from "@/lib/data";
import { Container } from "./Container";
import { SectionLabel, SectionText, SectionTitle } from "./SectionLabel";

export function ChallengesSection() {
  return (
    <section className="w-full overflow-hidden bg-white py-8 sm:py-10 lg:py-14">
      <Container>
        <SectionLabel label="DESAFIOS" />
        <SectionTitle className="max-w-2xl text-brand-dark">
          O problema que resolvemos
        </SectionTitle>
        <SectionText className="mt-3 max-w-3xl text-brand-gray sm:mt-4">
          Quando o conhecimento da empresa não está estruturado, a execução
          perde força. Decisores enfrentam dores reais que impactam
          resultados.
        </SectionText>

        <div className="mt-6 grid gap-3 sm:mt-8 sm:gap-4 md:grid-cols-2 xl:grid-cols-3 lg:mt-12 lg:gap-6">
          {challenges.map((challenge) => (
            <article
              key={challenge.title}
              className="min-w-0 rounded-[15px] border border-[#dbdbdb] bg-white p-4 sm:p-6 lg:p-8"
            >
              <div className="mb-3 flex size-10 items-center justify-center rounded-[10px] bg-brand-green/15 sm:mb-4 sm:size-11 lg:size-[50px]">
                <BriefcaseBusiness className="size-5 text-brand-green sm:size-6 lg:size-8" />
              </div>
              <h3 className="text-base font-bold text-brand-dark sm:text-lg lg:text-[22px]">
                {challenge.title}
              </h3>
              <p className="mt-1.5 text-sm text-brand-dark/74 sm:mt-2 sm:text-base lg:text-lg">
                {challenge.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
