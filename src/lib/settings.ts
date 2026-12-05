import { prisma } from "@/lib/db";

export async function getSetting(key: string, fallback = "") {
  const row = await prisma.setting.findUnique({ where: { key } });
  return row?.value ?? fallback;
}

export async function planEnabled() {
  return (await getSetting("planEnabled", "true")) === "true";
}

export async function publicBrand() {
  const [companyName, supportEmail] = await Promise.all([
    getSetting("companyName", "Plan Card"),
    getSetting("supportEmail", "desk@plancard.test"),
  ]);
  return { companyName, supportEmail };
}
