import Link from "next/link";
import { PageHead } from "@/components/article";
import { prisma } from "@/lib/db";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Plan Card journal",
  "Notes on complete lesson cards, WEEK_PLANS, whole minutes, and who can close an account.",
);

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({ where: { published: true }, orderBy: { publishedAt: "desc" } });
  return (
    <div className="stack">
      <PageHead eyebrow="Journal" title="Notes from the planning desk" lede="Four essays shipped with the install. They describe the rules the software actually uses." />
      {posts.map((post) => (
        <article key={post.id} className="sheet">
          <p className="eyebrow">{post.publishedAt.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })} · {post.authorName}</p>
          <h2><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2>
          <p>{post.excerpt}</p>
        </article>
      ))}
    </div>
  );
}
