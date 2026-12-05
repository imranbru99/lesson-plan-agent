import { notFound } from "next/navigation";
import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export default async function JobDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ notice?: string }>;
}) {
  const { id } = await params;
  const query = await searchParams;
  await requirePermission("jobs.read");
  const job = await prisma.job.findUnique({ where: { id }, include: { createdBy: true } });
  if (!job) notFound();
  return (
    <>
      <PageHead eyebrow={job.status} title={job.type} lede={`Attempts ${job.attempts}. Queued by ${job.createdBy?.email || "the seed"}.`} />
      <Flash notice={query.notice} />
      <article className="sheet stack">
        <p><strong>Payload.</strong> {job.payload}</p>
        <p><strong>Result.</strong> {job.result || "No result yet."}</p>
        {job.lastError ? <p><strong>Error.</strong> {job.lastError}</p> : null}
      </article>
    </>
  );
}
