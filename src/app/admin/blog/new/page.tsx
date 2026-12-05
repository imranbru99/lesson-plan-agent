import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { savePost } from "@/server/content-actions";
import { requirePermission } from "@/server/session";

export default async function NewPostPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const query = await searchParams;
  await requirePermission("blog.write");
  return (
    <>
      <PageHead eyebrow="Journal" title="New post" />
      <Flash error={query.error} />
      <form action={savePost} className="sheet">
        <label className="field"><span>Title</span><input name="title" required /></label>
        <label className="field"><span>Slug</span><input name="slug" placeholder="Leave blank to build it from the title" /></label>
        <label className="field"><span>Excerpt</span><textarea name="excerpt" required /></label>
        <label className="field"><span>Body</span><textarea name="content" required /></label>
        <label className="field"><span>Author</span><input name="authorName" defaultValue="Plan Card desk" /></label>
        <label className="choice"><input type="checkbox" name="published" value="yes" defaultChecked /> Published</label>
        <button className="btn" type="submit">Save post</button>
      </form>
    </>
  );
}
