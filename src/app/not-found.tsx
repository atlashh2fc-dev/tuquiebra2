import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="grain relative flex min-h-[70vh] items-center overflow-hidden bg-ink-950 pt-[var(--header-h)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[26rem] w-[26rem] -translate-x-1/2 rounded-full bg-gold-500/8 blur-[130px]"
      />
      <div className="container-x relative text-center">
        <p className="font-display text-7xl font-semibold text-gold-gradient sm:text-8xl">404</p>
        <h1 className="mt-6 font-display text-2xl font-semibold text-balance text-bone-50 sm:text-3xl">
          No encontramos la página que buscas
        </h1>
        <p className="mx-auto mt-4 max-w-md text-pretty text-bone-400">
          Es posible que el enlace haya cambiado. Vuelve al inicio o escríbenos y te orientamos.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3.5">
          <ButtonLink href="/" size="lg">
            Ir al inicio
          </ButtonLink>
          <ButtonLink href="/contacto" variant="outline" size="lg">
            Contactar
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
