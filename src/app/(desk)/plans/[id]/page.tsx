import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { formatDay, formatWeek, weekKeyForDay } from "@/lib/dates";
import { completeLabel, minuteLabel } from "@/lib/format";
import { prisma } from "@/lib/db";
import { planIsComplete } from "@/lib/plans";
import { deletePlan } from "@/server/plan-actions";
import { can, requireUser } from "@/server/session";

export default async function PlanDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string; notice?: string }>;
}) {
  const { id } = await params;
  const query = await searchParams;
  const user = await requireUser();
  const plan = await prisma.plan.findUnique({ where: { id }, include: { user: true } });
  if (!plan) notFound();
  const allowed = plan.userId === user.id ? can(user, "plans.read.own") || can(user, "plans.read.all") : can(user, "plans.read.all");
  if (!allowed) notFound();
  const complete = planIsComplete(plan);
  const writable = plan.userId === user.id ? can(user, "plans.write.own") || can(user, "plans.write.all") : can(user, "plans.write.all");
  return (
    <>
      <PageHead eyebrow={`${plan.subject} · ${plan.grade}`} title={plan.title} lede={plan.objective.trim() || "This card has an empty objective, so it is open."} />
      <Flash error={query.error} notice={query.notice} />
      <article className="card">
        <p><span className="pill">{completeLabel(complete)}</span></p>
        <p>{minuteLabel(plan.minutes)} · {formatDay(plan.taughtOn)}</p>
        <p className="small muted">Week of {formatWeek(weekKeyForDay(plan.taughtOn))}</p>
        <p className="small muted">{plan.user.name} · {plan.user.email}</p>
        {writable ? (
          <div className="actions">
            <Link className="btn" href={`/plans/${plan.id}/edit`}>Edit</Link>
          </div>
        ) : null}
      </article>
      {writable ? (
        <form action={deletePlan} className="sheet">
          <input type="hidden" name="id" value={plan.id} />
          <label className="choice"><input type="checkbox" name="confirm" value="yes" /> Remove this card</label>
          <button className="btn-danger" type="submit">Delete card</button>
        </form>
      ) : null}
    </>
  );
}
