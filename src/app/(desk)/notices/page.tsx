import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { markNoticeRead } from "@/server/account-actions";
import { requireUser } from "@/server/session";

export default async function NoticesPage({ searchParams }: { searchParams: Promise<{ notice?: string }> }) {
  const query = await searchParams;
  const user = await requireUser();
  const notices = await prisma.notice.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" }, take: 40 });
  return (
    <>
      <PageHead eyebrow="Notices" title="What the week job wrote" lede="A notice appears when your filed count changes and you asked to be told. Nothing is emailed." />
      <Flash notice={query.notice} />
      {notices.length === 0 ? <p>No notices yet.</p> : notices.map((notice) => (
        <article key={notice.id} className="sheet">
          <h2>{notice.title}</h2>
          <p>{notice.body}</p>
          <p className="small muted">{notice.createdAt.toLocaleString("en-US")} · {notice.read ? "Read" : "Unread"}</p>
          {notice.read ? null : (
            <form action={markNoticeRead}>
              <input type="hidden" name="id" value={notice.id} />
              <button className="btn-ghost" type="submit">Mark read</button>
            </form>
          )}
        </article>
      ))}
    </>
  );
}
