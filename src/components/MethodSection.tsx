import { Fragment } from "react";
import { methodSteps } from "@/lib/data";
import { Container } from "./Container";
import { SectionLabel, SectionText, SectionTitle } from "./SectionLabel";

function MethodStep({ step, index }: { step: string; index: number }) {
  return (
    <div className="relative flex min-w-0 flex-1 flex-col items-center">
      <div className="relative z-10 flex size-12 items-center justify-center rounded-full bg-brand-green text-lg font-bold text-white">
        {index + 1}
      </div>
      <div className="-mt-6 flex min-h-[130px] w-full items-center justify-center rounded-[15px] border border-[#dbdbdb] bg-white px-2 py-8 text-center">
        <p className="text-sm font-bold leading-snug text-brand-dark">{step}</p>
      </div>
    </div>
  );
}

function MethodConnector({ variant }: { variant: "top" | "bottom" }) {
  const isTop = variant === "top";

  return (
    <div
      className={`flex w-8 shrink-0 items-center justify-center xl:w-10 ${
        isTop ? "mt-6" : "mt-[72px]"
      }`}
      aria-hidden
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/method-arrow.png"
        alt=""
        className={`size-10 object-contain xl:size-11 ${
          isTop
            ? "-scale-y-100 -rotate-[40.78deg] opacity-60"
            : "rotate-[47.12deg] opacity-70"
        }`}
      />
    </div>
  );
}

function MethodMobileStep({ step, index }: { step: string; index: number }) {
  return (
    <article className="flex w-full min-w-0 items-start gap-3 rounded-[15px] border border-[#dbdbdb] bg-white p-4 sm:gap-4 sm:p-5">
      <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-green text-sm font-bold text-white sm:size-11 sm:text-lg">
        {index + 1}
      </div>
      <div className="min-w-0 pt-0.5">
        <h3 className="text-sm font-bold leading-snug text-brand-dark sm:text-base">
          {step}
        </h3>
      </div>
    </article>
  );
}

export function MethodSection() {
  return (
    <section id="metodo" className="w-full overflow-hidden bg-white py-8 sm:py-10 lg:py-14">
      <Container>
        <SectionLabel label="MÉTODO" />
        <SectionTitle className="max-w-3xl text-brand-dark">
          Da estratégia à aprendizagem aplicada
        </SectionTitle>
        <SectionText className="mt-3 max-w-3xl text-brand-gray sm:mt-4">
          Nosso trabalho começa pela compreensão da estratégia, da cultura e
          das necessidades reais da empresa. A partir disso, estruturamos
          soluções educacionais com intencionalidade, linguagem adequada,
          recursos digitais e acompanhamento prático.
        </SectionText>

        <div className="mt-8 hidden w-full min-w-0 items-start xl:mt-16 xl:flex">
          {methodSteps.map((step, index) => (
            <Fragment key={step}>
              <MethodStep step={step} index={index} />
              {index < methodSteps.length - 1 && (
                <MethodConnector variant={index % 2 === 0 ? "top" : "bottom"} />
              )}
            </Fragment>
          ))}
        </div>

        <div className="mt-6 flex w-full min-w-0 flex-col gap-3 xl:hidden">
          {methodSteps.map((step, index) => (
            <MethodMobileStep key={step} step={step} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
