import { notFound } from "next/navigation";
import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { PlanForm } from "@/components/plan-form";
import { formatDay } from "@/lib/dates";
import { completeLabel, minuteLabel } from "@/lib/format";
import { prisma } from "@/lib/db";
import { planIsComplete } from "@/lib/plans";
import { deletePlan, savePlan } from "@/server/plan-actions";
import { can, requirePermission } from "@/server/session";

export default async function AdminPlanPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string; notice?: string }>;
}) {
  const { id } = await params;
  const query = await searchParams;
  const actor = await requirePermission("plans.read.all");
  const plan = await prisma.plan.findUnique({ where: { id }, include: { user: true } });
  if (!plan) notFound();
  const writable = can(actor, "plans.write.all");
  return (
    <>
      <PageHead eyebrow={plan.user.email} title={plan.title} lede={`${completeLabel(planIsComplete(plan))} · ${minuteLabel(plan.minutes)} · ${formatDay(plan.taughtOn)}`} />
      <Flash error={query.error} notice={query.notice} />
      {writable ? <PlanForm action={savePlan} plan={{ ...plan, userId: plan.userId }} fromAdmin cancelHref="/admin/plans" /> : <p>{plan.objective || "Empty objective."}</p>}
      {writable ? (
        <form action={deletePlan} className="sheet">
          <input type="hidden" name="id" value={plan.id} />
          <input type="hidden" name="from" value="admin" />
          <label className="choice"><input type="checkbox" name="confirm" value="yes" /> Remove this card</label>
          <button className="btn-danger" type="submit">Delete card</button>
        </form>
      ) : null}
    </>
  );
}
