import { Button } from "./Button";
import { Container } from "./Container";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative w-full overflow-hidden bg-brand-blue bg-cover bg-center min-h-[380px] sm:min-h-[460px] lg:min-h-[584px]"
      style={{ backgroundImage: "url('/images/hero.jpg')" }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-brand-blue/90 via-brand-blue/70 to-brand-blue/50 lg:bg-gradient-to-r lg:from-brand-blue lg:via-brand-blue/80 lg:to-transparent" />
      <div className="absolute inset-0 bg-black/40 lg:bg-black/50" />

      <Container className="relative flex min-h-[380px] flex-col justify-center py-10 sm:min-h-[460px] sm:py-14 lg:min-h-[584px] lg:py-20">
        <h1 className="text-[1.375rem] font-bold leading-snug text-white sm:text-3xl sm:leading-tight lg:text-[51px]">
          Educação corporativa que transforma conhecimento em desempenho.
        </h1>
        <p className="mt-3 text-sm font-semibold leading-relaxed text-white sm:mt-5 sm:text-base lg:text-xl">
          A Planos Academy estrutura plataformas, conteúdos, trilhas e programas
          de aprendizagem para empresas que precisam desenvolver pessoas,
          fortalecer cultura e sustentar resultados.
        </p>
        <div className="mt-6 w-full sm:mt-8 lg:max-w-[366px]">
          <Button href="#solucoes">Conhecer soluções para empresas</Button>
        </div>
      </Container>
    </section>
  );
}
