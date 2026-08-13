export type Paso = { n: string; title: string; description: string };

export const proceso = {
  eyebrow: "ASÍ TRABAJAMOS",
  titleLines: ["DEL PROBLEMA A UNA", "ESTRATEGIA LEGAL"],
  subtitle: "Un proceso simple para comprender tu situación, explicarte las alternativas y hacernos cargo si decides avanzar.",
  cta: { label: "EVALUAR MI CASO", href: "/contacto" },
  articleLink: { label: "Conocer nuestras soluciones", href: "/#servicios" },
  pasos: [
    { n: "01", title: "Conocemos tu situación", description: "Nos cuentas qué está ocurriendo y revisamos los antecedentes principales." },
    { n: "02", title: "Hacemos el diagnóstico", description: "Analizamos deudas, patrimonio, juicios, ingresos y demás antecedentes relevantes." },
    { n: "03", title: "Definimos la estrategia", description: "Determinamos qué alternativas jurídicas existen y explicamos sus consecuencias." },
    { n: "04", title: "Nos hacemos cargo", description: "Si decides avanzar, asumimos la asesoría o representación necesaria durante el procedimiento." },
  ] satisfies Paso[],
} as const;
