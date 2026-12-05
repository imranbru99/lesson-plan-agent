import Link from "next/link";
import { PageHead } from "@/components/article";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export default async function MessagesPage() {
  await requirePermission("messages.read");
  const messages = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <>
      <PageHead eyebrow="Messages" title="Notes from the contact form" lede="These stay in the database. Plan Card does not email them." />
      {messages.length === 0 ? <p>No messages yet.</p> : (
        <div className="table-wrap sheet">
          <table>
            <thead><tr><th>When</th><th>From</th><th>Subject</th></tr></thead>
            <tbody>
              {messages.map((message) => (
                <tr key={message.id}>
                  <td>{message.createdAt.toLocaleString("en-US")}</td>
                  <td>{message.name}<div className="small muted">{message.email}</div></td>
                  <td><Link href={`/admin/messages/${message.id}`}>{message.subject}</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
