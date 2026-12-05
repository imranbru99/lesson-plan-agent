import Link from "next/link";
import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export default async function AdminBlogPage({ searchParams }: { searchParams: Promise<{ notice?: string }> }) {
  const query = await searchParams;
  await requirePermission("blog.write");
  const posts = await prisma.blogPost.findMany({ orderBy: { updatedAt: "desc" } });
  return (
    <>
      <PageHead eyebrow="Journal" title="Posts on the public site" />
      <Flash notice={query.notice} />
      <Link className="btn" href="/admin/blog/new">New post</Link>
      <div className="table-wrap sheet">
        <table>
          <thead><tr><th>Title</th><th>Slug</th><th>Published</th></tr></thead>
          <tbody>
            {posts.map((post) => (
              <tr key={post.id}>
                <td><Link href={`/admin/blog/${post.id}`}>{post.title}</Link></td>
                <td>{post.slug}</td>
                <td>{post.published ? "Yes" : "Draft"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
