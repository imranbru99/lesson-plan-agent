import { PageHead } from "@/components/article";
import { PlanTable } from "@/components/plan-table";
import { prisma } from "@/lib/db";
import { planIsComplete } from "@/lib/plans";
import { requireUser } from "@/server/session";

export default async function OpenPage() {
  const user = await requireUser();
  const rows = await prisma.plan.findMany({ where: { userId: user.id }, orderBy: { taughtOn: "desc" } });
  const open = rows.filter((plan) => !planIsComplete(plan));
  return (
    <>
      <PageHead eyebrow="Open cards" title="Not ready to file" lede="These cards are missing a sentence, have zero minutes, or both. WEEK_PLANS leaves them out of the count." />
      <PlanTable plans={open} hrefBase="/plans" />
    </>
  );
}
