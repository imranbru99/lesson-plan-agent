import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Article, PageHead } from "@/components/article";
import { prisma } from "@/lib/db";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post || !post.published) return { title: "Journal" };
  return { title: post.title, description: post.excerpt, openGraph: { title: post.title, description: post.excerpt, type: "article" } };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post || !post.published) notFound();
  return (
    <article>
      <PageHead
        eyebrow={`${post.authorName} · ${post.publishedAt.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}`}
        title={post.title}
        lede={post.excerpt}
      />
      <Article content={post.content} />
    </article>
  );
}
