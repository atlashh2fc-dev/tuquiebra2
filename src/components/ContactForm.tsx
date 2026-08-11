"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { enviarConsulta, type ContactState } from "@/app/actions/contacto";
import { contacto } from "@/lib/content/contacto";
import { Button } from "@/components/ui/Button";

const inputCls =
  "peer w-full rounded-xl border border-bone-100/12 bg-ink-900/70 px-4 pb-2.5 pt-6 text-[15px] text-bone-50 outline-none transition-all duration-400 placeholder:text-transparent hover:border-bone-100/22 focus:border-gold-400/70 focus:bg-ink-850";

const labelCls =
  "pointer-events-none absolute left-4 top-4 origin-left text-sm text-bone-500 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] peer-focus:top-2 peer-focus:text-[10.5px] peer-focus:uppercase peer-focus:tracking-[0.16em] peer-focus:text-gold-300 peer-[&:not(:placeholder-shown)]:top-2 peer-[&:not(:placeholder-shown)]:text-[10.5px] peer-[&:not(:placeholder-shown)]:uppercase peer-[&:not(:placeholder-shown)]:tracking-[0.16em] peer-[&:not(:placeholder-shown)]:text-gold-300";

function FieldError({ message }: { message?: string }) {
  return (
    <AnimatePresence>
      {message ? (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="mt-1.5 text-xs text-red-300/90"
        >
          {message}
        </motion.p>
      ) : null}
    </AnimatePresence>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" withArrow disabled={pending} className="w-full sm:w-auto">
      {pending ? contacto.form.submitting : contacto.form.submit}
    </Button>
  );
}

const initialState: ContactState = { status: "idle" };

export function ContactForm() {
  const pathname = usePathname();
  const [state, formAction] = useActionState(enviarConsulta, initialState);

  if (state.status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="surface-card flex flex-col items-start gap-4 rounded-2xl p-9"
        role="status"
        aria-live="polite"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-400/40 bg-gold-400/12">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 text-gold-300">
            <path
              d="M4 12.5 9.5 18 20 6.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <h3 className="font-display text-xl font-semibold text-bone-50">
          {contacto.form.successTitle}
        </h3>
        <p className="text-sm leading-relaxed text-bone-400">{contacto.form.successBody}</p>
      </motion.div>
    );
  }

  return (
    <form action={formAction} className="surface-card rounded-2xl p-6 sm:p-9" noValidate>
      <input type="hidden" name="pagina" value={pathname} />

      {/* Campo trampa, oculto para personas y visible para bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">No completar</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="relative">
          <input
            id="nombre"
            name="nombre"
            type="text"
            required
            placeholder=" "
            autoComplete="name"
            className={inputCls}
          />
          <label htmlFor="nombre" className={labelCls}>
            {contacto.form.fields.nombre}
          </label>
          <FieldError message={state.fieldErrors?.nombre} />
        </div>

        <div className="relative">
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder=" "
            autoComplete="email"
            className={inputCls}
          />
          <label htmlFor="email" className={labelCls}>
            {contacto.form.fields.email}
          </label>
          <FieldError message={state.fieldErrors?.email} />
        </div>

        <div className="relative">
          <input
            id="telefono"
            name="telefono"
            type="tel"
            required
            placeholder=" "
            autoComplete="tel"
            className={inputCls}
          />
          <label htmlFor="telefono" className={labelCls}>
            {contacto.form.fields.telefono}
          </label>
          <FieldError message={state.fieldErrors?.telefono} />
        </div>

        <div className="relative">
          <input
            id="empresa"
            name="empresa"
            type="text"
            placeholder=" "
            autoComplete="organization"
            className={inputCls}
          />
          <label htmlFor="empresa" className={labelCls}>
            {contacto.form.fields.empresa}
          </label>
        </div>

        <div className="relative sm:col-span-2">
          <label
            htmlFor="servicio"
            className="mb-2 block text-[10.5px] font-semibold uppercase tracking-[0.16em] text-gold-300"
          >
            {contacto.form.fields.servicio}
          </label>
          <select
            id="servicio"
            name="servicio"
            required
            defaultValue=""
            className="w-full appearance-none rounded-xl border border-bone-100/12 bg-ink-900/70 px-4 py-3.5 text-[15px] text-bone-50 outline-none transition-all duration-400 hover:border-bone-100/22 focus:border-gold-400/70 focus:bg-ink-850"
          >
            <option value="" disabled>
              Selecciona una opción
            </option>
            {contacto.form.servicios.map((s) => (
              <option key={s} value={s} className="bg-ink-900">
                {s}
              </option>
            ))}
          </select>
          <FieldError message={state.fieldErrors?.servicio} />
        </div>

        <div className="relative sm:col-span-2">
          <textarea
            id="mensaje"
            name="mensaje"
            required
            rows={5}
            placeholder=" "
            className={`${inputCls} resize-y`}
          />
          <label htmlFor="mensaje" className={labelCls}>
            {contacto.form.fields.mensaje}
          </label>
          <FieldError message={state.fieldErrors?.mensaje} />
        </div>
      </div>

      <AnimatePresence>
        {state.status === "error" && state.message ? (
          <motion.p
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            role="alert"
            className="mt-5 rounded-xl border border-red-400/25 bg-red-500/8 px-4 py-3 text-sm text-red-200"
          >
            {state.message}
          </motion.p>
        ) : null}
      </AnimatePresence>

      <div className="mt-7">
        <SubmitButton />
      </div>
    </form>
  );
}
