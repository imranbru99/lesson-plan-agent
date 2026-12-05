import Link from "next/link";
import { PageHead } from "@/components/article";
import { startOfWeek } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { planIsComplete } from "@/lib/plans";
import { planEnabled } from "@/lib/settings";
import { requireStaff } from "@/server/session";

export default async function AdminHome() {
  const actor = await requireStaff();
  const weekKey = startOfWeek();
  const [plans, filings, users, pending, flag] = await Promise.all([
    prisma.plan.findMany(),
    prisma.weekFiling.findMany({ where: { weekKey } }),
    prisma.user.count(),
    prisma.job.count({ where: { status: "pending" } }),
    planEnabled(),
  ]);
  const complete = plans.filter((plan) => planIsComplete(plan)).length;
  const filed = filings.reduce((sum, row) => sum + row.completeCount, 0);
  return (
    <>
      <PageHead eyebrow="Admin" title={`Desk overview, ${actor.name.split(" ")[0]}`} lede="The filed count is the sum of WEEK_PLANS results for the current week." />
      <section className="grid-3">
        <article className="card stat"><strong>{filed}</strong><span>Filed this week</span></article>
        <article className="card stat"><strong>{complete}</strong><span>Complete cards</span></article>
        <article className="card stat"><strong>{plans.length - complete}</strong><span>Open cards</span></article>
        <article className="card stat"><strong>{users}</strong><span>Accounts</span></article>
        <article className="card stat"><strong>{pending}</strong><span>Jobs waiting</span></article>
        <article className="card stat"><strong>{flag ? "On" : "Off"}</strong><span>planEnabled</span></article>
      </section>
      <div className="actions">
        <Link className="btn" href="/admin/jobs">Run the queue</Link>
        <Link className="btn-ghost" href="/admin/plans">Review cards</Link>
        <Link className="btn-ghost" href="/admin/charts">See the chart</Link>
      </div>
    </>
  );
}
