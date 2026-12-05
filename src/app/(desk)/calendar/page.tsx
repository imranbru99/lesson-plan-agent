import Link from "next/link";
import { PageHead } from "@/components/article";
import { addDays, dayKey, monthBounds, monthKey } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { planIsComplete } from "@/lib/plans";
import { requireUser } from "@/server/session";

export default async function CalendarPage() {
  const user = await requireUser();
  const key = monthKey();
  const bounds = monthBounds(key);
  const plans = await prisma.plan.findMany({
    where: { userId: user.id, taughtOn: { gte: bounds.start, lte: bounds.end } },
    orderBy: { title: "asc" },
  });
  const byDay = new Map<string, typeof plans>();
  for (const plan of plans) {
    const list = byDay.get(plan.taughtOn) || [];
    list.push(plan);
    byDay.set(plan.taughtOn, list);
  }
  const [year, month] = key.split("-").map(Number);
  const first = new Date(year, month - 1, 1);
  const lead = (first.getDay() + 6) % 7;
  const cells: string[] = [];
  for (let i = 0; i < lead; i += 1) cells.push("");
  let cursor = bounds.start;
  while (cursor <= bounds.end) {
    cells.push(cursor);
    cursor = addDays(cursor, 1);
  }
  const today = dayKey();
  return (
    <>
      <PageHead eyebrow="Calendar" title={bounds.label} lede="Days with lesson cards. Complete and open are counted separately so an empty objective does not look finished." />
      <div className="cal" aria-label="Month">
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((label) => (
          <div key={label} className="small muted">{label}</div>
        ))}
        {cells.map((day, index) => {
          const list = day ? byDay.get(day) || [] : [];
          const complete = list.filter((plan) => planIsComplete(plan)).length;
          return (
            <div key={`${day}-${index}`} className="cal-cell">
              {day ? (
                <>
                  <strong>{Number(day.slice(-2))}{day === today ? " · today" : ""}</strong>
                  <span className="small">{list.length ? `${complete} complete / ${list.length}` : ""}</span>
                  {list.slice(0, 2).map((plan) => (
                    <div key={plan.id} className="small"><Link href={`/plans/${plan.id}`}>{plan.title}</Link></div>
                  ))}
                </>
              ) : null}
            </div>
          );
        })}
      </div>
    </>
  );
}
