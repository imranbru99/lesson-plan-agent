import { csvRow } from "@/lib/csv";
import { weekKeyForDay } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { planIsComplete } from "@/lib/plans";
import { can, requireUser } from "@/server/session";

export async function GET() {
  const user = await requireUser();
  const all = can(user, "export.plans");
  const plans = await prisma.plan.findMany({
    where: all ? {} : { userId: user.id },
    include: { user: true },
    orderBy: [{ taughtOn: "desc" }, { title: "asc" }],
  });
  const lines = [
    csvRow(["taught_on", "title", "subject", "grade", "minutes", "objective", "complete", "week_key", "email"]),
    ...plans.map((plan) =>
      csvRow([
        plan.taughtOn,
        plan.title,
        plan.subject,
        plan.grade,
        plan.minutes,
        plan.objective,
        planIsComplete(plan) ? "yes" : "no",
        weekKeyForDay(plan.taughtOn),
        plan.user.email,
      ]),
    ),
  ];
  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="plan-card-plans.csv"',
    },
  });
}
