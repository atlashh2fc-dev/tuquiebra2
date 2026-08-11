import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { blogIndex, posts } from "@/lib/content/blog";
import { finalCta } from "@/lib/content/home";
import { Rise } from "@/components/motion/TextReveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHeader } from "@/components/sections/PageHeader";

export const metadata: Metadata = {
  title: blogIndex.title,
  description: blogIndex.subtitle,
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <PageHeader
        titleLines={[blogIndex.title]}
        subtitle={blogIndex.subtitle}
        numeral="02"
      />

      <section className="bg-graphite-900 py-16 lg:py-20">
        <div className="container-x">
          <div className="border-t border-sand-100/8">
            {posts.map((post, i) => (
              <Rise key={post.slug} delay={i * 80}>
                <article className="index-row group border-b border-sand-100/8">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="grid gap-6 py-8 lg:grid-cols-[10rem_minmax(0,1fr)_minmax(0,0.9fr)] lg:items-start lg:gap-10 lg:py-10"
                  >
                    <div className="relative aspect-16/10 overflow-hidden rounded-[3px] border border-sand-100/10 lg:aspect-4/3">
                      <Image
                        src={post.cardImage}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 10rem, 92vw"
                        className="object-cover grayscale transition-[filter,transform] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:grayscale-0"
                      />
                      <div className="absolute inset-0 bg-graphite-950/30 transition-opacity duration-700 group-hover:opacity-0" />
                    </div>

                    <div>
                      <time
                        dateTime={post.dateISO}
                        className="label block text-sand-600"
                      >
                        {post.date}
                      </time>
                      <h2 className="mt-3.5 font-display text-[1.3rem] leading-snug text-balance text-sand-100 transition-colors duration-500 group-hover:text-sand-50 lg:text-[1.5rem]">
                        {post.cardTitle}
                      </h2>
                      <span className="mt-5 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-sand-500 transition-colors duration-500 group-hover:text-sand-200">
                        {blogIndex.cta}
                        <span aria-hidden="true" className="arrow-swap">
                          <span>→</span>
                          <span>→</span>
                        </span>
                      </span>
                    </div>

                    <div className="space-y-2">
                      {post.cardExcerpt.map((line) => (
                        <p key={line} className="text-[13px] leading-relaxed text-sand-600">
                          {line}
                        </p>
                      ))}
                    </div>
                  </Link>
                </article>
              </Rise>
            ))}
          </div>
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
