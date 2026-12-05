import { writeAudit } from "@/lib/audit";
import { JOB_TYPE } from "@/lib/constants";
import { endOfWeek } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { planIsComplete } from "@/lib/plans";
import { planEnabled } from "@/lib/settings";

type WeekPayload = { userId?: string; weekKey?: string };

export function parseJobPayload(payload: string): WeekPayload {
  try {
    const parsed = JSON.parse(payload) as WeekPayload;
    return {
      userId: typeof parsed.userId === "string" ? parsed.userId : undefined,
      weekKey: typeof parsed.weekKey === "string" ? parsed.weekKey : undefined,
    };
  } catch {
    return {};
  }
}

export async function fileWeekPlans(userId: string, weekKey: string, actorId: string | null) {
  if (!(await planEnabled())) {
    return `Skipped the week of ${weekKey} because planEnabled is off. The filed count was left unchanged.`;
  }

  const person = await prisma.user.findUnique({ where: { id: userId } });
  if (!person) throw new Error("That account is no longer on this install.");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(weekKey)) throw new Error("WEEK_PLANS needs a week key.");

  const weekEnd = endOfWeek(weekKey);
  const plans = await prisma.plan.findMany({
    where: { userId, taughtOn: { gte: weekKey, lte: weekEnd } },
    orderBy: [{ taughtOn: "asc" }, { title: "asc" }],
  });
  const complete = plans.filter((plan) => planIsComplete(plan));
  const completeCount = complete.length;
  const existing = await prisma.weekFiling.findUnique({
    where: { userId_weekKey: { userId, weekKey } },
  });
  await prisma.weekFiling.upsert({
    where: { userId_weekKey: { userId, weekKey } },
    create: { userId, weekKey, completeCount, cardCount: plans.length },
    update: { completeCount, cardCount: plans.length },
  });

  const titles = complete.map((plan) => plan.title).join("; ") || "none";
  const detail = `Filed ${completeCount} complete ${completeCount === 1 ? "plan" : "plans"} for the week of ${weekKey}. ${plans.length} ${plans.length === 1 ? "card falls" : "cards fall"} in the week. Complete titles: ${titles}.`;

  if (person.notifyOnFile && (!existing || existing.completeCount !== completeCount)) {
    await prisma.notice.create({
      data: {
        userId,
        title: `Week filed at ${completeCount}`,
        body: detail,
      },
    });
  }

  await writeAudit(actorId, "weeks.file", "WeekFiling", null, detail);
  return detail;
}

export async function enqueueWeekPlans(createdById: string, userId: string, weekKey: string) {
  if (!(await planEnabled())) return null;
  const pending = await prisma.job.findMany({
    where: { type: JOB_TYPE, status: "pending" },
    select: { payload: true },
  });
  const same = pending.some((job) => {
    const parsed = parseJobPayload(job.payload);
    return parsed.userId === userId && parsed.weekKey === weekKey;
  });
  if (same) return null;
  return prisma.job.create({
    data: {
      type: JOB_TYPE,
      payload: JSON.stringify({ userId, weekKey }),
      status: "pending",
      runAt: new Date(),
      createdById,
    },
  });
}

async function runJob(type: string, payload: string, actorId: string | null) {
  if (type !== JOB_TYPE) {
    throw new Error(`No handler is registered for job type ${type}.`);
  }
  const parsed = parseJobPayload(payload);
  if (!parsed.userId || !parsed.weekKey) throw new Error("WEEK_PLANS needs a userId and a weekKey.");
  return fileWeekPlans(parsed.userId, parsed.weekKey, actorId);
}

export async function processDueJobs(now = new Date()) {
  const due = await prisma.job.findMany({
    where: { status: "pending", runAt: { lte: now } },
    orderBy: { runAt: "asc" },
    take: 25,
  });
  const summary = { processed: 0, completed: 0, failed: 0 };

  for (const job of due) {
    const locked = await prisma.job.updateMany({
      where: { id: job.id, status: "pending" },
      data: { status: "processing", attempts: { increment: 1 } },
    });
    if (locked.count === 0) continue;
    summary.processed += 1;
    try {
      const result = await runJob(job.type, job.payload, job.createdById);
      await prisma.job.update({
        where: { id: job.id },
        data: { status: "completed", result: result.slice(0, 4000), lastError: "" },
      });
      summary.completed += 1;
    } catch (error) {
      const message = error instanceof Error ? error.message : "Job failed";
      await prisma.job.update({
        where: { id: job.id },
        data: { status: "failed", lastError: message.slice(0, 1000) },
      });
      summary.failed += 1;
    }
  }

  return summary;
}
