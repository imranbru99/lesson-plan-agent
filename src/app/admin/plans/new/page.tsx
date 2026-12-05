import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { PlanForm } from "@/components/plan-form";
import { prisma } from "@/lib/db";
import { savePlan } from "@/server/plan-actions";
import { requirePermission } from "@/server/session";

export default async function AdminNewPlanPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const query = await searchParams;
  await requirePermission("plans.write.all");
  const people = await prisma.user.findMany({
    where: { active: true },
    orderBy: { name: "asc" },
    select: { id: true, name: true, email: true },
  });
  return (
    <>
      <PageHead eyebrow="New card" title="Add a card for a teacher" />
      <Flash error={query.error} />
      <PlanForm action={savePlan} people={people} fromAdmin cancelHref="/admin/plans" />
    </>
  );
}
