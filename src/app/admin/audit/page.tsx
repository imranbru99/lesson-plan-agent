import { PageHead } from "@/components/article";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export default async function AuditPage() {
  await requirePermission("audit.read");
  const rows = await prisma.auditLog.findMany({
    orderBy: { createdAt: "desc" },
    take: 80,
    include: { actor: true },
  });
  return (
    <>
      <PageHead eyebrow="Audit" title="What changed" />
      <div className="table-wrap sheet">
        <table>
          <thead><tr><th>When</th><th>Who</th><th>Action</th><th>Detail</th></tr></thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>{row.createdAt.toLocaleString("en-US")}</td>
                <td>{row.actor?.email || "system"}</td>
                <td>{row.action}</td>
                <td>{row.detail}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
