import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, posts, type Block } from "@/lib/content/blog";
import { finalCta } from "@/lib/content/home";
import { Rise, TextReveal } from "@/components/motion/TextReveal";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/sections/CtaBand";
import { BaseGrid } from "@/components/motion/Spotlight";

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
    <p className="text-[15.5px] leading-[1.85] text-sand-400">
      {parts.map((part, i) => {
        const match = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
        if (!match) return <span key={i}>{part}</span>;
        return (
          <Link
            key={i}
            href={match[2]}
            className="text-sand-100 underline decoration-sand-600 underline-offset-4 transition-colors duration-400 hover:decoration-sand-200"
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
      <Rise>
        <h2 className="mt-12 font-display text-[1.3rem] leading-snug text-sand-100">
          {block.text}
        </h2>
      </Rise>
    );
  }

  if (block.type === "image") {
    return (
      <Rise>
        <figure className="group my-11 overflow-hidden rounded-[3px] border border-sand-100/10">
          <Image
            src={block.src}
            alt={block.alt}
            width={1200}
            height={900}
            sizes="(min-width: 1024px) 44rem, 92vw"
            className="h-auto w-full object-cover grayscale transition-[filter] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:grayscale-0"
            priority={index === 0}
          />
        </figure>
      </Rise>
    );
  }

  return (
    <Rise>
      <div className="mt-6">
        <Paragraph text={block.text} />
      </div>
    </Rise>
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
        <header className="relative overflow-hidden bg-graphite-900 pt-[calc(var(--header-h)+52px)] lg:pt-[calc(var(--header-h)+76px)]">
          <BaseGrid fade="radial-gradient(90% 70% at 20% 0%, #000, transparent 68%)" />

          <div className="container-x relative max-w-3xl pb-12">
            <Rise>
              <Link
                href="/blog"
                className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-sand-500 transition-colors duration-400 hover:text-sand-100"
              >
                <span aria-hidden="true">←</span>
                Volver al blog
              </Link>
            </Rise>

            <TextReveal
              as="h1"
              lines={[post.title]}
              className="mt-7 font-display text-display text-balance text-sand-100"
              delay={60}
            />

            <Rise delay={200}>
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2">
                <time dateTime={post.dateISO} className="label text-sand-400">
                  {post.date}
                </time>
                <span className="h-3 w-px bg-sand-100/12" aria-hidden="true" />
                <span className="label text-sand-600">
                  Tiempo de lectura: {post.readingTime}
                </span>
              </div>
            </Rise>

            <Rise delay={260}>
              <p className="mt-8 border-l border-sand-100/20 pl-5 text-lead text-pretty text-sand-300">
                {post.lead}
              </p>
            </Rise>
          </div>

          <div className="h-px w-full bg-sand-100/8" />
        </header>

        <div className="bg-graphite-900 pb-16 pt-4 lg:pb-20">
          <div className="container-x max-w-3xl">
            {post.body.map((block, i) => (
              <BlockRenderer key={i} block={block} index={i} />
            ))}

            <Rise>
              <div className="mt-14">
                <ButtonLink href="/contacto" size="lg">
                  Solicitar asesoría
                </ButtonLink>
              </div>
            </Rise>
          </div>
        </div>
      </article>

      <CtaBand
        title={finalCta.title}
        subtitle={finalCta.subtitle}
        ctaLabel="SOLICITAR ASESORÍA"
        ctaHref="/contacto"
      />
    </>
  );
}
