import { PageHead } from "@/components/article";
import { startOfWeek } from "@/lib/dates";
import { minuteLabel } from "@/lib/format";
import { minuteTotal } from "@/lib/plans";
import { weekSnapshot } from "@/lib/week";
import { prisma } from "@/lib/db";
import { requireUser } from "@/server/session";

export default async function MinutesPage() {
  const user = await requireUser();
  const [snap, all] = await Promise.all([
    weekSnapshot(user.id, startOfWeek()),
    prisma.plan.findMany({ where: { userId: user.id } }),
  ]);
  return (
    <>
      <PageHead eyebrow="Minutes" title="Length is not the filed count" lede="WEEK_PLANS files how many complete cards are in the week. This page adds the minutes so you can see length beside that count." />
      <section className="grid-3">
        <article className="card stat"><strong>{minuteLabel(minuteTotal(snap.plans, true))}</strong><span>Complete cards this week</span></article>
        <article className="card stat"><strong>{minuteLabel(minuteTotal(snap.plans, false))}</strong><span>All cards this week</span></article>
        <article className="card stat"><strong>{minuteLabel(minuteTotal(all, true))}</strong><span>Complete cards on the desk</span></article>
      </section>
      <p>The sample week files 3 plans. Their minutes are 45, 40, and 50. The open water-cycle card is 35 minutes and is not part of the filed count.</p>
    </>
  );
}
