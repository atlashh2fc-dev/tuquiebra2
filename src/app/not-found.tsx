import { ButtonLink } from "@/components/ui/Button";
import { BaseGrid } from "@/components/motion/Spotlight";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[68vh] items-center overflow-hidden bg-graphite-900 pt-[var(--header-h)]">
      <BaseGrid fade="radial-gradient(70% 70% at 50% 40%, #000, transparent 70%)" />

      <div className="container-x relative">
        <span aria-hidden="true" className="numeral block text-[9rem] leading-none sm:text-[12rem]">
          404
        </span>
        <h1 className="mt-6 max-w-lg font-display text-title font-normal text-balance text-sand-100">
          No encontramos la página que buscas
        </h1>
        <p className="mt-4 max-w-md text-body text-pretty text-sand-500">
          Es posible que el enlace haya cambiado. Vuelve al inicio o escríbenos y te orientamos.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href="/" size="lg">
            Ir al inicio
          </ButtonLink>
          <ButtonLink href="/contacto" variant="line" size="lg">
            Contactar
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
