import { PageHead } from "@/components/article";
import { prisma } from "@/lib/db";
import { planIsComplete } from "@/lib/plans";
import { requireStaff } from "@/server/session";

export default async function ChartsPage() {
  await requireStaff();
  const plans = await prisma.plan.findMany({ include: { user: true } });
  const complete = plans.filter((plan) => planIsComplete(plan)).length;
  const open = plans.length - complete;
  const max = Math.max(plans.length, 1);
  const byTeacher = new Map<string, { name: string; complete: number; open: number }>();
  for (const plan of plans) {
    const row = byTeacher.get(plan.userId) || { name: plan.user.name, complete: 0, open: 0 };
    if (planIsComplete(plan)) row.complete += 1;
    else row.open += 1;
    byTeacher.set(plan.userId, row);
  }
  return (
    <>
      <PageHead eyebrow="Charts" title="Complete against open" lede="The bars count cards. They are not a sum of minutes." />
      <article className="sheet stack">
        <div>
          <p>Complete · {complete}</p>
          <div className="bar-track"><div className="bar-fill" style={{ width: `${(complete / max) * 100}%` }} /></div>
        </div>
        <div>
          <p>Open · {open}</p>
          <div className="bar-track"><div className="bar-fill" style={{ width: `${(open / max) * 100}%`, opacity: 0.55 }} /></div>
        </div>
      </article>
      {Array.from(byTeacher.values()).map((row) => (
        <article key={row.name} className="sheet">
          <h2>{row.name}</h2>
          <p>{row.complete} complete · {row.open} open</p>
        </article>
      ))}
    </>
  );
}
