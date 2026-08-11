import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, posts, type Block } from "@/lib/content/blog";
import { finalCta } from "@/lib/content/home";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/sections/CtaBand";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.metaDescription,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.metaDescription,
      publishedTime: post.dateISO,
      url: `/blog/${post.slug}`,
      images: [post.cardImage],
    },
  };
}

/** Renderiza los enlaces en formato [texto](href) presentes en el texto original. */
function Paragraph({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return (
    <p className="text-[16px] leading-[1.9] text-bone-300">
      {parts.map((part, i) => {
        const match = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
        if (!match) return <span key={i}>{part}</span>;
        return (
          <Link
            key={i}
            href={match[2]}
            className="text-gold-300 underline decoration-gold-400/40 underline-offset-4 transition-colors duration-300 hover:text-gold-200 hover:decoration-gold-400"
          >
            {match[1]}
          </Link>
        );
      })}
    </p>
  );
}

function BlockRenderer({ block, index }: { block: Block; index: number }) {
  if (block.type === "h3") {
    return (
      <Reveal delay={0.03}>
        <h2 className="mt-12 font-display text-xl leading-snug font-semibold text-bone-50 sm:text-2xl">
          {block.text}
        </h2>
      </Reveal>
    );
  }

  if (block.type === "image") {
    return (
      <Reveal delay={0.03}>
        <figure className="my-12 overflow-hidden rounded-2xl border border-bone-100/10">
          <Image
            src={block.src}
            alt={block.alt}
            width={1200}
            height={900}
            sizes="(min-width: 1024px) 48rem, 92vw"
            className="h-auto w-full object-cover"
            priority={index === 0}
          />
        </figure>
      </Reveal>
    );
  }

  return (
    <Reveal delay={0.03}>
      <div className="mt-6">
        <Paragraph text={block.text} />
      </div>
    </Reveal>
  );
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    datePublished: post.dateISO,
    author: { "@type": "Organization", name: "Tu Quiebra" },
    publisher: { "@type": "Organization", name: "Tu Quiebra" },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article>
        <header className="grain relative overflow-hidden bg-ink-950 pb-14 pt-[calc(var(--header-h)+72px)] lg:pb-16 lg:pt-[calc(var(--header-h)+104px)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-40 top-0 h-[26rem] w-[26rem] rounded-full bg-gold-500/8 blur-[130px]"
          />
          <div className="container-x relative max-w-3xl">
            <Reveal>
              <Link
                href="/blog"
                className="group inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-300 transition-colors duration-300 hover:text-gold-200"
              >
                <span className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-1">
                  ←
                </span>
                Volver al blog
              </Link>
            </Reveal>

            <Reveal delay={0.06}>
              <h1 className="mt-7 font-display text-3xl leading-[1.12] font-semibold text-balance text-bone-50 sm:text-4xl lg:text-[2.85rem]">
                {post.title}
              </h1>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] uppercase tracking-[0.2em] text-bone-500">
                <time dateTime={post.dateISO} className="text-gold-400">
                  {post.date}
                </time>
                <span className="h-3 w-px bg-bone-100/15" aria-hidden="true" />
                <span>Tiempo de lectura: {post.readingTime}</span>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <p className="mt-8 border-l-2 border-gold-400/60 pl-5 text-lg leading-relaxed text-pretty text-bone-200">
                {post.lead}
              </p>
            </Reveal>
          </div>
        </header>

        <div className="bg-ink-950 pb-20 lg:pb-24">
          <div className="container-x max-w-3xl">
            {post.body.map((block, i) => (
              <BlockRenderer key={i} block={block} index={i} />
            ))}

            <Reveal delay={0.05}>
              <div className="mt-14">
                <ButtonLink href="/contacto" size="lg">
                  Solicitar asesoría
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </article>

      <CtaBand
        tone="quiet"
        title={finalCta.title}
        subtitle={finalCta.subtitle}
        ctaLabel="SOLICITAR ASESORÍA"
        ctaHref="/contacto"
      />
    </>
  );
}
