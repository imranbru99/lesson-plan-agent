import { notFound, redirect } from "next/navigation";
import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { PlanForm } from "@/components/plan-form";
import { prisma } from "@/lib/db";
import { savePlan } from "@/server/plan-actions";
import { can, requireUser } from "@/server/session";

export default async function EditPlanPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const query = await searchParams;
  const user = await requireUser();
  const plan = await prisma.plan.findUnique({ where: { id } });
  if (!plan) notFound();
  const allowed = plan.userId === user.id ? can(user, "plans.write.own") || can(user, "plans.write.all") : can(user, "plans.write.all");
  if (!allowed) redirect("/forbidden");
  return (
    <>
      <PageHead eyebrow="Edit" title={plan.title} lede="Saving queues WEEK_PLANS when planEnabled is on." />
      <Flash error={query.error} />
      <PlanForm action={savePlan} plan={{ ...plan, userId: plan.userId }} cancelHref={`/plans/${plan.id}`} />
    </>
  );
}
