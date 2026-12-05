import { endOfWeek } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { planIsComplete } from "@/lib/plans";

export async function weekSnapshot(userId: string, weekKey: string) {
  const weekEnd = endOfWeek(weekKey);
  const [plans, outside, filing] = await Promise.all([
    prisma.plan.findMany({
      where: { userId, taughtOn: { gte: weekKey, lte: weekEnd } },
      orderBy: [{ taughtOn: "asc" }, { title: "asc" }],
    }),
    prisma.plan.findMany({
      where: { userId, OR: [{ taughtOn: { lt: weekKey } }, { taughtOn: { gt: weekEnd } }] },
      orderBy: { taughtOn: "desc" },
    }),
    prisma.weekFiling.findUnique({ where: { userId_weekKey: { userId, weekKey } } }),
  ]);
  const liveCount = plans.filter((plan) => planIsComplete(plan)).length;
  return { weekKey, weekEnd, plans, outside, filing, liveCount };
}
