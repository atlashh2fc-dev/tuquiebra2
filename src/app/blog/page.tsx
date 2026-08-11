import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { blogIndex, posts } from "@/lib/content/blog";
import { finalCta } from "@/lib/content/home";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = {
  title: blogIndex.title,
  description: blogIndex.subtitle,
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <section className="grain relative overflow-hidden bg-ink-950 pb-16 pt-[calc(var(--header-h)+80px)] lg:pb-20 lg:pt-[calc(var(--header-h)+112px)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-0 h-[28rem] w-[28rem] rounded-full bg-gold-500/8 blur-[130px]"
        />
        <div className="container-x relative">
          <SectionHeading
            as="h1"
            titleLines={[blogIndex.title]}
            subtitle={blogIndex.subtitle}
            align="left"
          />
        </div>
      </section>

      <section className="bg-ink-950 pb-24 lg:pb-32">
        <div className="container-x">
          <RevealGroup className="grid gap-7 md:grid-cols-2">
            {posts.map((post) => (
              <RevealItem key={post.slug}>
                <article className="surface-card group relative flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-gold-400/35">
                  <div className="relative aspect-16/10 overflow-hidden">
                    <Image
                      src={post.cardImage}
                      alt={post.cardTitle}
                      fill
                      sizes="(min-width: 768px) 46vw, 92vw"
                      className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 to-transparent" />
                  </div>

                  <div className="flex flex-1 flex-col gap-4 p-7">
                    <time
                      dateTime={post.dateISO}
                      className="text-[11px] uppercase tracking-[0.22em] text-gold-400"
                    >
                      {post.date}
                    </time>
                    <h2 className="font-display text-lg leading-snug font-semibold text-balance text-bone-50">
                      {post.cardTitle}
                    </h2>
                    <div className="flex-1 space-y-2">
                      {post.cardExcerpt.map((line) => (
                        <p key={line} className="text-sm leading-relaxed text-bone-400">
                          {line}
                        </p>
                      ))}
                    </div>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex w-fit items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-300 transition-colors duration-300 hover:text-gold-200"
                    >
                      {blogIndex.cta}
                      <span className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5">
                        →
                      </span>
                      <span className="absolute inset-0" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <CtaBand
        title={finalCta.title}
        subtitle={finalCta.subtitle}
        ctaLabel={finalCta.cta.label}
        ctaHref={finalCta.cta.href}
      />
    </>
  );
}
