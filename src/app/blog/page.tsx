import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Journal",
  description: "Training, franchise, and product insights from ISI® Elite Training.",
};

export default function BlogPage() {
  return (
    <section className="container-shell pt-32 pb-24">
      <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">Journal</p>
      <h1 className="mt-3 font-display text-[clamp(3rem,8vw,5.5rem)] leading-[0.9]">
        Training journal
      </h1>
      <p className="mt-4 max-w-2xl text-[var(--muted)]">
        Editorial content modeled for Ghost → headless CMS migration — categories, authors, and SEO
        fields preserved.
      </p>

      <ul className="mt-14 grid gap-10 md:grid-cols-2">
        {blogPosts.map((post) => (
          <li key={post.slug}>
            <Link href={`/blog/${post.slug}`} className="focus-ring group block">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={post.image}
                  alt=""
                  fill
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <p className="mt-4 text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                {post.category} · {post.readMinutes} min
              </p>
              <h2 className="mt-2 font-display text-3xl group-hover:text-[var(--accent)] transition-colors">
                {post.title}
              </h2>
              <p className="mt-2 text-sm text-[var(--muted)]">{post.excerpt}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
