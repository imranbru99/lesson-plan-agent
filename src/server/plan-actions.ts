"use server";

import { redirect } from "next/navigation";
import { writeAudit } from "@/lib/audit";
import { dayKey, parseDay, weekKeyForDay } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { fail } from "@/lib/http";
import { enqueueWeekPlans } from "@/lib/jobs";
import { planEnabled } from "@/lib/settings";
import { parseGrade, parseMinutes, parseObjective, parseSubject, parseTitle, textValue } from "@/lib/validators";
import { can, requireUser } from "@/server/session";

export async function savePlan(formData: FormData) {
  const actor = await requireUser();
  const id = textValue(formData.get("id"));
  const existing = id ? await prisma.plan.findUnique({ where: { id } }) : null;
  if (id && !existing) fail("/plans", "plan-missing");

  const requestedOwner = textValue(formData.get("userId"));
  const ownerId = existing?.userId || requestedOwner || actor.id;
  const fromAdmin = textValue(formData.get("from")) === "admin";

  if (existing) {
    const allowed =
      existing.userId === actor.id
        ? can(actor, "plans.write.own") || can(actor, "plans.write.all")
        : can(actor, "plans.write.all");
    if (!allowed) redirect("/forbidden");
  } else if (ownerId === actor.id) {
    if (!can(actor, "plans.write.own") && !can(actor, "plans.write.all")) redirect("/forbidden");
  } else if (!can(actor, "plans.write.all")) {
    redirect("/forbidden");
  }

  const owner = await prisma.user.findUnique({ where: { id: ownerId } });
  const base = id ? (fromAdmin ? `/admin/plans/${id}` : `/plans/${id}/edit`) : fromAdmin ? "/admin/plans/new" : "/plans/new";
  if (!owner) fail(base, "user-missing");

  const title = parseTitle(textValue(formData.get("title")));
  const objective = parseObjective(textValue(formData.get("objective")));
  const minutes = parseMinutes(textValue(formData.get("minutes")));
  const subject = parseSubject(textValue(formData.get("subject")));
  const grade = parseGrade(textValue(formData.get("grade")));
  const taughtOn = parseDay(textValue(formData.get("taughtOn")) || dayKey());
  if (!title) fail(base, "title");
  if (objective === null) fail(base, "objective");
  if (minutes == null) fail(base, "minutes");
  if (!subject) fail(base, "plan-subject");
  if (!grade) fail(base, "grade");
  if (!taughtOn) fail(base, "day");

  const enabled = await planEnabled();
  let savedId = existing?.id ?? "";
  if (existing) {
    await prisma.plan.update({
      where: { id: existing.id },
      data: { title, objective, minutes, subject, grade, taughtOn },
    });
    savedId = existing.id;
    await writeAudit(
      actor.id,
      "plans.update",
      "Plan",
      existing.id,
      `${title}, ${minutes} minutes, ${taughtOn}, objective ${objective ? "set" : "empty"}.`,
    );
  } else {
    const created = await prisma.plan.create({
      data: { userId: ownerId, title, objective, minutes, subject, grade, taughtOn },
    });
    savedId = created.id;
    await writeAudit(
      actor.id,
      "plans.create",
      "Plan",
      created.id,
      `${title}, ${minutes} minutes, ${taughtOn}, objective ${objective ? "set" : "empty"}.`,
    );
  }

  if (enabled) {
    const weeks = new Set<string>([weekKeyForDay(taughtOn)]);
    if (existing) weeks.add(weekKeyForDay(existing.taughtOn));
    for (const weekKey of weeks) {
      await enqueueWeekPlans(actor.id, ownerId, weekKey);
    }
  }

  const notice = enabled ? "plan-saved" : "plan-saved-off";
  redirect(fromAdmin ? `/admin/plans/${savedId}?notice=${notice}` : `/plans/${savedId}?notice=${notice}`);
}

export async function deletePlan(formData: FormData) {
  const actor = await requireUser();
  const id = textValue(formData.get("id"));
  const fromAdmin = textValue(formData.get("from")) === "admin";
  if (formData.get("confirm") !== "yes") fail(fromAdmin ? `/admin/plans/${id}` : `/plans/${id}`, "confirm");
  const existing = await prisma.plan.findUnique({ where: { id } });
  if (!existing) fail(fromAdmin ? "/admin/plans" : "/plans", "plan-missing");
  const allowed =
    existing.userId === actor.id
      ? can(actor, "plans.write.own") || can(actor, "plans.write.all")
      : can(actor, "plans.write.all");
  if (!allowed) redirect("/forbidden");

  await prisma.plan.delete({ where: { id: existing.id } });
  await writeAudit(actor.id, "plans.delete", "Plan", existing.id, `Removed ${existing.title}.`);

  const enabled = await planEnabled();
  if (enabled) await enqueueWeekPlans(actor.id, existing.userId, weekKeyForDay(existing.taughtOn));
  redirect(`${fromAdmin ? "/admin/plans" : "/plans"}?notice=${enabled ? "plan-removed" : "plan-removed-off"}`);
}
