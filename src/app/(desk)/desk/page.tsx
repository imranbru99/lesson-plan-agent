import Link from "next/link";
import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { startOfWeek, formatWeek } from "@/lib/dates";
import { minuteLabel } from "@/lib/format";
import { minuteTotal, planIsComplete } from "@/lib/plans";
import { prisma } from "@/lib/db";
import { weekSnapshot } from "@/lib/week";
import { requireUser } from "@/server/session";

export default async function DeskPage({ searchParams }: { searchParams: Promise<{ notice?: string; error?: string }> }) {
  const query = await searchParams;
  const user = await requireUser();
  const weekKey = startOfWeek();
  const snap = await weekSnapshot(user.id, weekKey);
  const all = await prisma.plan.count({ where: { userId: user.id } });
  const open = snap.plans.filter((plan) => !planIsComplete(plan)).length;
  return (
    <>
      <PageHead eyebrow="Desk" title={`Good planning, ${user.name.split(" ")[0]}`} lede={user.roomNote || "Your lesson cards and this week's filed count."} />
      <Flash error={query.error} notice={query.notice} />
      <section className="grid-3">
        <article className="card stat"><strong>{snap.filing?.completeCount ?? "—"}</strong><span>Filed complete plans</span></article>
        <article className="card stat"><strong>{snap.liveCount}</strong><span>Complete cards this week</span></article>
        <article className="card stat"><strong>{all}</strong><span>Cards on your desk</span></article>
      </section>
      <article className="sheet">
        <h2>{formatWeek(weekKey)}</h2>
        <p>The live count is {snap.liveCount} complete card{snap.liveCount === 1 ? "" : "s"} out of {snap.plans.length}. Open cards this week: {open}. Minutes on complete cards: {minuteLabel(minuteTotal(snap.plans, true))}.</p>
        <div className="actions">
          <Link className="btn" href="/plans/new">New card</Link>
          <Link className="btn-ghost" href="/week">Open the week</Link>
          <Link className="btn-ghost" href="/board">See the board</Link>
        </div>
      </article>
    </>
  );
}
