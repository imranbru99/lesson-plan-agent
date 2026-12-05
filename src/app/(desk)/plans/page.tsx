import Link from "next/link";
import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { PlanTable } from "@/components/plan-table";
import { prisma } from "@/lib/db";
import { one } from "@/lib/validators";
import { planIsComplete } from "@/lib/plans";
import { can, requireUser } from "@/server/session";

export default async function PlansPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; notice?: string; q?: string; subject?: string; state?: string }>;
}) {
  const query = await searchParams;
  const user = await requireUser();
  const q = one(query.q).trim();
  const subject = one(query.subject).trim();
  const state = one(query.state);
  const seeAll = can(user, "plans.read.all");
  const rows = await prisma.plan.findMany({
    where: {
      ...(seeAll ? {} : { userId: user.id }),
      ...(q ? { title: { contains: q } } : {}),
      ...(subject ? { subject: { contains: subject } } : {}),
    },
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
      <PageHead eyebrow="Plans" title="Lesson cards" lede="A card is complete when the objective is a sentence and the minutes are greater than zero." />
      <Flash error={query.error} notice={query.notice} />
      <form className="filters" method="get">
        <label className="field"><span>Title</span><input name="q" defaultValue={q} /></label>
        <label className="field"><span>Subject</span><input name="subject" defaultValue={subject} /></label>
        <label className="field">
          <span>State</span>
          <select name="state" defaultValue={state}>
            <option value="">All</option>
            <option value="complete">Complete</option>
            <option value="open">Open</option>
          </select>
        </label>
        <button className="btn" type="submit">Filter</button>
        <Link className="btn-ghost" href="/plans/new">New card</Link>
      </form>
      <PlanTable plans={plans} hrefBase="/plans" showTeacher={seeAll} />
    </>
  );
}
