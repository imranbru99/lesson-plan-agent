import { PageHead } from "@/components/article";
import { PlanTable } from "@/components/plan-table";
import { formatWeek, startOfWeek } from "@/lib/dates";
import { planEnabled } from "@/lib/settings";
import { weekSnapshot } from "@/lib/week";
import { requireUser } from "@/server/session";

export default async function WeekPage() {
  const user = await requireUser();
  const weekKey = startOfWeek();
  const [snap, flag] = await Promise.all([weekSnapshot(user.id, weekKey), planEnabled()]);
  return (
    <>
      <PageHead eyebrow="This week" title={formatWeek(weekKey)} lede="WEEK_PLANS files the count of complete cards in this span. Open cards stay visible and stay out of the count." />
      <section className="grid-3">
        <article className="card stat"><strong>{snap.filing?.completeCount ?? "—"}</strong><span>Filed count</span></article>
        <article className="card stat"><strong>{snap.liveCount}</strong><span>Live complete cards</span></article>
        <article className="card stat"><strong>{snap.plans.length}</strong><span>Cards in the week</span></article>
      </section>
      <p className="small muted">planEnabled is {flag ? "on" : "off"}. {snap.filing ? "A filing exists for this week." : "No filing has been written for this week yet."}</p>
      <PlanTable plans={snap.plans} hrefBase="/plans" />
      {snap.outside.length > 0 ? (
        <section className="stack">
          <h2>Outside this week</h2>
          <PlanTable plans={snap.outside} hrefBase="/plans" />
        </section>
      ) : null}
    </>
  );
}
