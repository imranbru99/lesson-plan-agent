import { PageHead } from "@/components/article";
import { formatWeek } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export default async function FilingsPage() {
  await requirePermission("plans.read.all");
  const filings = await prisma.weekFiling.findMany({
    include: { user: true },
    orderBy: [{ weekKey: "desc" }, { user: { name: "asc" } }],
  });
  return (
    <>
      <PageHead eyebrow="Filings" title="Filed week counts" lede="completeCount is the number WEEK_PLANS wrote. cardCount includes open cards in the same week." />
      <div className="table-wrap sheet">
        <table>
          <thead>
            <tr><th>Teacher</th><th>Week</th><th>Filed</th><th>Cards</th></tr>
          </thead>
          <tbody>
            {filings.length === 0 ? (
              <tr><td colSpan={4}>No week has been filed.</td></tr>
            ) : filings.map((filing) => (
              <tr key={filing.id}>
                <td>{filing.user.name}<div className="small muted">{filing.user.email}</div></td>
                <td>{formatWeek(filing.weekKey)}</td>
                <td>{filing.completeCount}</td>
                <td>{filing.cardCount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
