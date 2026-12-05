import bcrypt from "bcryptjs";
import { addDays, dayKey, startOfWeek } from "../src/lib/dates";
import { prisma } from "../src/lib/db";
import { enqueueWeekPlans, processDueJobs } from "../src/lib/jobs";
import { planIsComplete } from "../src/lib/plans";
import { PERMISSIONS, STAFF_EXCLUDED, USER_PERMISSIONS } from "../src/lib/permissions";
import { SAMPLE_LESSONS } from "../src/lib/sample-lessons";
import { posts } from "./journal";

function lessonDate(weekStart: string, dayOffset: number, today: string) {
  const planned = addDays(weekStart, dayOffset);
  return planned > today ? today : planned;
}

async function main() {
  await prisma.job.deleteMany();
  await prisma.weekFiling.deleteMany();
  await prisma.plan.deleteMany();
  await prisma.notice.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.contactMessage.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.testimonial.deleteMany();
  await prisma.pricingPlan.deleteMany();
  await prisma.mediaAsset.deleteMany();
  await prisma.setting.deleteMany();
  await prisma.user.deleteMany();
  await prisma.rolePermission.deleteMany();
  await prisma.permission.deleteMany();
  await prisma.role.deleteMany();

  await prisma.permission.createMany({
    data: PERMISSIONS.map((permission) => ({
      key: permission.key,
      name: permission.name,
      description: permission.description,
    })),
  });
  const permissions = await prisma.permission.findMany();
  const byKey = new Map(permissions.map((permission) => [permission.key, permission.id]));
  const excluded = new Set<string>(STAFF_EXCLUDED);

  const adminRole = await prisma.role.create({
    data: {
      name: "ADMIN",
      description: "Full install control, including roles and account deletion.",
      permissions: { create: permissions.map((permission) => ({ permissionId: permission.id })) },
    },
  });
  const staffRole = await prisma.role.create({
    data: {
      name: "STAFF",
      description: "Review lesson cards, edit the journal, and run WEEK_PLANS. Cannot edit roles or delete users.",
      permissions: {
        create: permissions
          .filter((permission) => !excluded.has(permission.key))
          .map((permission) => ({ permissionId: permission.id })),
      },
    },
  });
  const userRole = await prisma.role.create({
    data: {
      name: "USER",
      description: "A teacher desk for lesson titles, objective sentences, and whole minutes.",
      permissions: {
        create: USER_PERMISSIONS.map((key) => ({ permissionId: byKey.get(key) || "" })),
      },
    },
  });

  const admin = await prisma.user.create({
    data: {
      name: "Helena Ward",
      email: "admin@plancard.test",
      passwordHash: await bcrypt.hash("Admin12345!", 10),
      roleId: adminRole.id,
      roomNote: "Keeps the install and the planEnabled flag.",
    },
  });
  await prisma.user.create({
    data: {
      name: "Owen Briggs",
      email: "staff@plancard.test",
      passwordHash: await bcrypt.hash("Staff12345!", 10),
      roleId: staffRole.id,
      roomNote: "Reviews cards and runs the week job.",
    },
  });
  const teacher = await prisma.user.create({
    data: {
      name: "Nia Calder",
      email: "user@plancard.test",
      passwordHash: await bcrypt.hash("User12345!", 10),
      roleId: userRole.id,
      roomNote: "Grade 6 science, room 214.",
      notifyOnFile: true,
    },
  });

  await prisma.setting.createMany({
    data: [
      { key: "companyName", value: "Plan Card" },
      { key: "supportEmail", value: "desk@plancard.test" },
      { key: "planEnabled", value: "true" },
    ],
  });

  const today = dayKey();
  const weekStart = startOfWeek();
  await prisma.plan.createMany({
    data: SAMPLE_LESSONS.map((lesson) => ({
      userId: teacher.id,
      title: lesson.title,
      objective: lesson.objective,
      minutes: lesson.minutes,
      subject: lesson.subject,
      grade: lesson.grade,
      taughtOn: lessonDate(weekStart, lesson.dayOffset, today),
    })),
  });

  const queued = await enqueueWeekPlans(admin.id, teacher.id, weekStart);
  if (!queued) throw new Error("Expected a WEEK_PLANS job for the current week.");
  const summary = await processDueJobs();
  if (summary.completed !== 1 || summary.failed !== 0) {
    throw new Error(`Expected one completed job, got ${summary.completed} completed and ${summary.failed} failed.`);
  }

  const filing = await prisma.weekFiling.findUnique({
    where: { userId_weekKey: { userId: teacher.id, weekKey: weekStart } },
  });
  if (!filing || filing.completeCount !== 3 || filing.cardCount !== 4) {
    throw new Error(`Expected filed count 3 across 4 cards, got ${filing?.completeCount} / ${filing?.cardCount}.`);
  }

  const stored = await prisma.plan.findMany({ where: { userId: teacher.id } });
  const open = stored.filter((plan) => !planIsComplete(plan));
  if (open.length !== 1 || open[0]?.objective !== "" || open[0]?.title !== "The Water Cycle in a Closed Jar") {
    throw new Error("Expected one open card with an empty objective.");
  }
  if (stored.filter((plan) => planIsComplete(plan)).length !== 3) {
    throw new Error("Expected three complete lesson cards.");
  }

  await prisma.blogPost.createMany({
    data: posts.map((post) => ({ ...post, published: true })),
  });

  await prisma.testimonial.createMany({
    data: [
      {
        name: "Mara Ellison",
        role: "Grade 6 science, sample desk",
        quote: "I can see which cards are finished before Friday's planning meeting, and an empty sentence stays off the count.",
        sortOrder: 1,
      },
      {
        name: "Jonah Hale",
        role: "Grade 5 mathematics, sample desk",
        quote: "Equivalent fractions stays a real lesson title. The week files how many cards are done, not how many I started.",
        sortOrder: 2,
      },
      {
        name: "Priya Sen",
        role: "Grade 7 English, sample desk",
        quote: "Whole minutes keep the card honest. Fifty is fifty, and the filed number is still the count of complete plans.",
        sortOrder: 3,
      },
    ],
  });

  await prisma.pricingPlan.createMany({
    data: [
      {
        name: "Chalk desk",
        price: "$0",
        period: "for one teacher",
        description: "A personal desk for lesson cards, the current week, and a CSV of your own plans.",
        features: "Own cards and week count\nCSV of your desk\nJournal and sample week\nNo checkout on this install",
        highlighted: false,
        sortOrder: 1,
      },
      {
        name: "Faculty",
        price: "$12",
        period: "per month, quoted",
        description: "Staff can review every teacher's cards and run WEEK_PLANS. Payment is arranged outside this app.",
        features: "Every card on the install\nJob queue and planEnabled\nJournal editing\nStill no card checkout here",
        highlighted: true,
        sortOrder: 2,
      },
      {
        name: "School board",
        price: "$36",
        period: "per month, quoted",
        description: "A written quote for a school that wants the same desk with an admin who owns roles.",
        features: "Admin roles and audit\nPricing text you can edit\nContact notes stored locally\nAsk the desk, do not pay here",
        highlighted: false,
        sortOrder: 3,
      },
    ],
  });

  await prisma.mediaAsset.createMany({
    data: [
      {
        name: "Green board edge",
        path: "/brand/card-edge.svg",
        mime: "image/svg+xml",
        note: "The chalk card mark used in the header.",
      },
      {
        name: "Chalk board field",
        path: "/brand/board-mark.svg",
        mime: "image/svg+xml",
        note: "A small board used on the sample week page.",
      },
    ],
  });

  console.log(`Seeded Plan Card. Week ${weekStart}. Filed count ${filing.completeCount}. Cards ${filing.cardCount}.`);
}

main()
  .catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
