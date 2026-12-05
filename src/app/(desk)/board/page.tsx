import Link from "next/link";
import { PageHead } from "@/components/article";
import { formatDay, startOfWeek } from "@/lib/dates";
import { completeLabel, minuteLabel } from "@/lib/format";
import { planIsComplete } from "@/lib/plans";
import { weekSnapshot } from "@/lib/week";
import { requireUser } from "@/server/session";

export default async function BoardPage() {
  const user = await requireUser();
  const snap = await weekSnapshot(user.id, startOfWeek());
  return (
    <>
      <PageHead eyebrow="Board" title="Cards on the green edge" lede="Each card this week is a chalk slip. Complete cards have a sentence. Open cards say so in words." />
      <div className="grid-2">
        {snap.plans.length === 0 ? <p>No cards fall in this week yet.</p> : snap.plans.map((plan) => (
          <article key={plan.id} className="card">
            <p className="eyebrow">{completeLabel(planIsComplete(plan))} · {formatDay(plan.taughtOn)}</p>
            <h2><Link href={`/plans/${plan.id}`}>{plan.title}</Link></h2>
            <p>{plan.objective.trim() || "Empty objective."}</p>
            <p className="small muted">{plan.subject} · {plan.grade} · {minuteLabel(plan.minutes)}</p>
          </article>
        ))}
      </div>
    </>
  );
}
