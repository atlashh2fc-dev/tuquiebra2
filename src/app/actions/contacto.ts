"use server";

import { z } from "zod";
import { getSupabaseAdmin } from "@/lib/supabase";

const schema = z.object({
  nombre: z.string().trim().min(2, "Ingresa tu nombre.").max(120),
  email: z.email("Ingresa un correo válido.").max(180),
  telefono: z.string().trim().min(6, "Ingresa un teléfono de contacto.").max(30),
  tipo: z.string().trim().min(1, "Selecciona una opción."),
  deuda: z.string().trim().min(1, "Indica un monto aproximado.").max(120),
  demandas: z.string().trim().min(1, "Selecciona una opción."),
  embargos: z.string().trim().min(1, "Selecciona una opción."),
  mensaje: z
    .string()
    .trim()
    .min(10, "Cuéntanos un poco más sobre tu caso.")
    .max(4000),
  // Campo trampa contra bots: debe llegar vacío.
  website: z.string().max(0).optional().or(z.literal("")),
  pagina: z.string().max(300).optional().or(z.literal("")),
});

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<keyof z.infer<typeof schema>, string>>;
};

export async function enviarConsulta(
  _prev: ContactState,
  formData: FormData
): Promise<ContactState> {
  const parsed = schema.safeParse({
    nombre: formData.get("nombre") ?? "",
    email: formData.get("email") ?? "",
    telefono: formData.get("telefono") ?? "",
    tipo: formData.get("tipo") ?? "",
    deuda: formData.get("deuda") ?? "",
    demandas: formData.get("demandas") ?? "",
    embargos: formData.get("embargos") ?? "",
    mensaje: formData.get("mensaje") ?? "",
    website: formData.get("website") ?? "",
    pagina: formData.get("pagina") ?? "",
  });

  if (!parsed.success) {
    const fieldErrors: ContactState["fieldErrors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof z.infer<typeof schema>;
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return {
      status: "error",
      message: "Revisa los campos marcados.",
      fieldErrors,
    };
  }

  // Bot detectado: respondemos éxito sin escribir nada.
  if (parsed.data.website) return { status: "success" };

  const supabase = getSupabaseAdmin();

  if (!supabase) {
    console.error("[contacto] Supabase no configurado: faltan variables de entorno.");
    return {
      status: "error",
      message:
        "El formulario no está disponible en este momento. Escríbenos por WhatsApp y te respondemos de inmediato.",
    };
  }

  const { error } = await supabase.from("leads").insert({
    nombre: parsed.data.nombre,
    email: parsed.data.email.toLowerCase(),
    telefono: parsed.data.telefono,
    empresa: parsed.data.tipo === "Empresa" ? "Empresa" : null,
    servicio: `Evaluación · ${parsed.data.tipo}`,
    mensaje: `Monto aproximado: ${parsed.data.deuda}\nDemandas: ${parsed.data.demandas}\nEmbargos: ${parsed.data.embargos}\n\n${parsed.data.mensaje}`,
    pagina: parsed.data.pagina || null,
  });

  if (error) {
    console.error("[contacto] Error al guardar el lead:", error.message);
    return {
      status: "error",
      message:
        "No pudimos enviar tu consulta. Inténtalo nuevamente o escríbenos por WhatsApp.",
    };
  }

  return { status: "success" };
}
