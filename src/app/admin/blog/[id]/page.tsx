import { notFound } from "next/navigation";
import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { deletePost, savePost } from "@/server/content-actions";
import { requirePermission } from "@/server/session";

export default async function EditPostPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string; notice?: string }>;
}) {
  const { id } = await params;
  const query = await searchParams;
  await requirePermission("blog.write");
  const post = await prisma.blogPost.findUnique({ where: { id } });
  if (!post) notFound();
  return (
    <>
      <PageHead eyebrow={post.slug} title={post.title} />
      <Flash error={query.error} notice={query.notice} />
      <form action={savePost} className="sheet">
        <input type="hidden" name="id" value={post.id} />
        <label className="field"><span>Title</span><input name="title" required defaultValue={post.title} /></label>
        <label className="field"><span>Slug</span><input name="slug" defaultValue={post.slug} /></label>
        <label className="field"><span>Excerpt</span><textarea name="excerpt" required defaultValue={post.excerpt} /></label>
        <label className="field"><span>Body</span><textarea name="content" required defaultValue={post.content} /></label>
        <label className="field"><span>Author</span><input name="authorName" defaultValue={post.authorName} /></label>
        <label className="choice"><input type="checkbox" name="published" value="yes" defaultChecked={post.published} /> Published</label>
        <button className="btn" type="submit">Save post</button>
      </form>
      <form action={deletePost} className="sheet">
        <input type="hidden" name="id" value={post.id} />
        <label className="choice"><input type="checkbox" name="confirm" value="yes" /> Remove this post</label>
        <button className="btn-danger" type="submit">Delete post</button>
      </form>
    </>
  );
}
