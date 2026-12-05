import Link from "next/link";
import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { PlanTable } from "@/components/plan-table";
import { prisma } from "@/lib/db";
import { planIsComplete } from "@/lib/plans";
import { one } from "@/lib/validators";
import { requirePermission } from "@/server/session";

export default async function AdminPlansPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; notice?: string; q?: string; state?: string }>;
}) {
  const query = await searchParams;
  await requirePermission("plans.read.all");
  const q = one(query.q).trim();
  const state = one(query.state);
  const rows = await prisma.plan.findMany({
    where: q ? { title: { contains: q } } : {},
    include: { user: { select: { name: true, email: true } } },
    orderBy: [{ taughtOn: "desc" }, { title: "asc" }],
  });
  const plans = rows.filter((plan) => {
    if (state === "complete") return planIsComplete(plan);
    if (state === "open") return !planIsComplete(plan);
    return true;
  });
  return (
    <>
      <PageHead eyebrow="Plans" title="Every lesson card" />
      <Flash error={query.error} notice={query.notice} />
      <form className="filters" method="get">
        <label className="field"><span>Title</span><input name="q" defaultValue={q} /></label>
        <label className="field">
          <span>State</span>
          <select name="state" defaultValue={state}>
            <option value="">All</option>
            <option value="complete">Complete</option>
            <option value="open">Open</option>
          </select>
        </label>
        <button className="btn" type="submit">Filter</button>
        <Link className="btn-ghost" href="/admin/plans/new">New card</Link>
      </form>
      <PlanTable plans={plans} hrefBase="/admin/plans" showTeacher />
    </>
  );
}
