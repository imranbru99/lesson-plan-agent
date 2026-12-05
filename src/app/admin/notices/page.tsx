import { PageHead } from "@/components/article";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export default async function AdminNoticesPage() {
  await requirePermission("notices.read");
  const notices = await prisma.notice.findMany({ include: { user: true }, orderBy: { createdAt: "desc" }, take: 60 });
  return (
    <>
      <PageHead eyebrow="Notices" title="Filing notes across desks" />
      {notices.length === 0 ? <p>No notices yet.</p> : notices.map((notice) => (
        <article key={notice.id} className="sheet">
          <h2>{notice.title}</h2>
          <p>{notice.body}</p>
          <p className="small muted">{notice.user.email} · {notice.read ? "Read" : "Unread"}</p>
        </article>
      ))}
    </>
  );
}
