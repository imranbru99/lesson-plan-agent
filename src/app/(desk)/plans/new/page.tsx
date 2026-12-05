import { redirect } from "next/navigation";
import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { PlanForm } from "@/components/plan-form";
import { prisma } from "@/lib/db";
import { savePlan } from "@/server/plan-actions";
import { can, requireUser } from "@/server/session";

export default async function NewPlanPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const query = await searchParams;
  const user = await requireUser();
  if (!can(user, "plans.write.own") && !can(user, "plans.write.all")) redirect("/forbidden");
  const people = can(user, "plans.write.all")
    ? await prisma.user.findMany({ where: { active: true }, orderBy: { name: "asc" }, select: { id: true, name: true, email: true } })
    : [];
  return (
    <>
      <PageHead eyebrow="New card" title="Add a lesson" lede="Name the lesson, write the objective or leave it empty, and set whole minutes." />
      <Flash error={query.error} />
      <PlanForm action={savePlan} people={people} cancelHref="/plans" />
    </>
  );
}
