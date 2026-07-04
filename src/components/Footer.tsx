import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { Container } from "./Container";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full overflow-hidden bg-brand-navy py-6 sm:py-8 lg:py-10">
      <Container className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <div className="min-w-0 space-y-1">
          <p className="text-xs font-light leading-relaxed text-white sm:text-sm lg:text-lg">
            © {year} Planos Academy. Todos os direitos reservados.
          </p>
          <p className="text-xs font-light text-white/80 sm:text-sm">
            Desenvolvido por{" "}
            <Link
              href="https://www.luanbelondev.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-white underline-offset-2 transition-opacity hover:underline hover:opacity-90"
            >
              Luan Belon
            </Link>
          </p>
        </div>

        <Link
          href="#inicio"
          className="flex size-10 shrink-0 items-center justify-center self-start rounded-[10px] bg-brand-green/30 text-white transition-colors hover:bg-brand-green/50 sm:size-11 sm:self-auto lg:size-[50px]"
          aria-label="Voltar ao topo"
        >
          <ArrowUp className="size-4 sm:size-5 lg:size-6" />
        </Link>
      </Container>
    </footer>
  );
}
