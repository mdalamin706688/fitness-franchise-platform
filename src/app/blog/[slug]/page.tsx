import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { blogPosts, getPostBySlug } from "@/lib/blog";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Article" };
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          datePublished: post.date,
          author: { "@type": "Person", name: post.author },
          publisher: { "@type": "Organization", name: SITE.name },
          description: post.excerpt,
        }}
      />
      <article className="pt-32 pb-24">
        <div className="container-shell max-w-3xl">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
            {post.category} · {post.date}
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.6rem,6vw,4.5rem)] leading-[0.92]">
            {post.title}
          </h1>
          <p className="mt-4 text-sm text-[var(--muted)]">
            By {post.author} · {post.readMinutes} min read
          </p>
        </div>
        <div className="relative mt-10 aspect-[21/9] w-full overflow-hidden">
          <Image src={post.image} alt="" fill className="object-cover" sizes="100vw" priority />
        </div>
        <div className="container-shell max-w-3xl mt-12 space-y-5 text-lg text-[var(--muted)]">
          {post.content.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </article>
    </>
  );
}
