"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import { fail } from "@/lib/http";
import { checkedYes, textValue, validatePassword, validatePersonName } from "@/lib/validators";
import { requireUser } from "@/server/session";

export async function updateProfile(formData: FormData) {
  const actor = await requireUser();
  const name = textValue(formData.get("name"));
  const phone = textValue(formData.get("phone"));
  const roomNote = textValue(formData.get("roomNote"));
  const notifyOnFile = checkedYes(formData, "notifyOnFile");
  if (validatePersonName(name)) fail("/profile", "name");
  if (phone.length > 40 || roomNote.length > 240) fail("/profile", "fields");
  await prisma.user.update({
    where: { id: actor.id },
    data: { name, phone, roomNote, notifyOnFile },
  });
  await writeAudit(actor.id, "profile.update", "User", actor.id, "Updated desk profile.");
  redirect("/profile?notice=profile-saved");
}

export async function changePassword(formData: FormData) {
  const actor = await requireUser();
  const current = String(formData.get("current") || "");
  const password = String(formData.get("password") || "");
  const confirm = String(formData.get("confirm") || "");
  const user = await prisma.user.findUnique({ where: { id: actor.id } });
  if (!user) fail("/account", "user-missing");
  const matches = await bcrypt.compare(current, user.passwordHash);
  if (!matches) fail("/account", "current-password");
  if (validatePassword(password)) fail("/account", "password");
  if (password !== confirm) fail("/account", "password-match");
  await prisma.user.update({
    where: { id: actor.id },
    data: { passwordHash: await bcrypt.hash(password, 10) },
  });
  await writeAudit(actor.id, "profile.password", "User", actor.id, "Changed password.");
  redirect("/account?notice=password-saved");
}

export async function markNoticeRead(formData: FormData) {
  const actor = await requireUser();
  const id = textValue(formData.get("id"));
  const notice = await prisma.notice.findUnique({ where: { id } });
  if (!notice || notice.userId !== actor.id) redirect("/forbidden");
  await prisma.notice.update({ where: { id }, data: { read: true } });
  redirect("/notices?notice=notice-read");
}
