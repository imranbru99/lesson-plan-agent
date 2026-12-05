import { notFound } from "next/navigation";
import { PageHead } from "@/components/article";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export default async function MessagePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await requirePermission("messages.read");
  const message = await prisma.contactMessage.findUnique({ where: { id } });
  if (!message) notFound();
  return (
    <>
      <PageHead eyebrow={message.email} title={message.subject} lede={`${message.name} · ${message.createdAt.toLocaleString("en-US")}`} />
      <article className="sheet"><p>{message.message}</p></article>
    </>
  );
}
