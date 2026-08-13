"use client";

import { usePathname } from "next/navigation";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { enviarConsulta, type ContactState } from "@/app/actions/contacto";
import { contacto } from "@/lib/content/contacto";
import { Button } from "@/components/ui/Button";

/* Campo con etiqueta flotante: sube y se convierte en versalita al enfocar. */
const inputCls =
  "peer w-full rounded-[2px] border border-sand-100/12 bg-sand-100/3 px-4 pb-2.5 pt-6 text-[14px] text-sand-100 outline-none transition-colors duration-400 placeholder:text-transparent hover:border-sand-100/22 focus:border-sand-200/50 focus:bg-sand-100/6";

const labelCls =
  "pointer-events-none absolute left-4 top-4 origin-left text-[13px] text-sand-500 transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] peer-focus:top-2 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-[0.18em] peer-focus:text-sand-300 peer-[&:not(:placeholder-shown)]:top-2 peer-[&:not(:placeholder-shown)]:text-[10px] peer-[&:not(:placeholder-shown)]:uppercase peer-[&:not(:placeholder-shown)]:tracking-[0.18em] peer-[&:not(:placeholder-shown)]:text-sand-300";

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1.5 text-[12px] text-sand-400">{message}</p>;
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
      <div
        className="glass flex flex-col items-start gap-4 rounded-[3px] p-8"
        role="status"
        aria-live="polite"
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-[2px] border border-sand-100/16">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 text-sand-200">
            <path
              d="M4 12.5 9.5 18 20 6.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <h3 className="font-display text-subtitle text-sand-100">
          {contacto.form.successTitle}
        </h3>
        <p className="text-body text-sand-500">{contacto.form.successBody}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="glass rounded-[3px] p-6 sm:p-8" noValidate>
      <input type="hidden" name="pagina" value={pathname} />

      {/* Campo trampa, oculto para personas y visible para bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">No completar</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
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
          <label htmlFor="tipo" className="label mb-2.5 block text-sand-500">{contacto.form.fields.tipo}</label>
          <select id="tipo" name="tipo" required defaultValue="" className="w-full appearance-none rounded-[2px] border border-sand-100/12 bg-sand-100/3 px-4 py-3.5 text-[14px] text-sand-100 outline-none">
            <option value="" disabled>Selecciona una opción</option>
            {contacto.form.tipos.map((s) => <option key={s} value={s} className="bg-graphite-850">{s}</option>)}
          </select>
          <FieldError message={state.fieldErrors?.tipo} />
        </div>

        <div className="relative">
          <input id="deuda" name="deuda" type="text" required placeholder=" " inputMode="numeric" className={inputCls} />
          <label htmlFor="deuda" className={labelCls}>{contacto.form.fields.deuda}</label>
          <FieldError message={state.fieldErrors?.deuda} />
        </div>

        {(["demandas", "embargos"] as const).map((field) => <div key={field}>
          <label htmlFor={field} className="label mb-2.5 block text-sand-500">{contacto.form.fields[field]}</label>
          <select id={field} name={field} required defaultValue="" className="w-full appearance-none rounded-[2px] border border-sand-100/12 bg-sand-100/3 px-4 py-3.5 text-[14px] text-sand-100 outline-none">
            <option value="" disabled>Selecciona una opción</option>
            {contacto.form.opciones.map((s) => <option key={s} value={s} className="bg-graphite-850">{s}</option>)}
          </select>
          <FieldError message={state.fieldErrors?.[field]} />
        </div>)}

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

      {state.status === "error" && state.message ? (
        <p
          role="alert"
          className="mt-5 rounded-[2px] border border-sand-100/14 bg-sand-100/4 px-4 py-3 text-[13px] text-sand-300"
        >
          {state.message}
        </p>
      ) : null}

      <div className="mt-7">
        <SubmitButton />
      </div>
    </form>
  );
}
