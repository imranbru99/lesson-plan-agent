import Link from "next/link";
import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { dayKey } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { queueWeekJob, runJobsAction } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; notice?: string; processed?: string; completed?: string; failed?: string }>;
}) {
  const query = await searchParams;
  await requirePermission("jobs.read");
  const [jobs, people] = await Promise.all([
    prisma.job.findMany({ orderBy: { createdAt: "desc" }, take: 40, include: { createdBy: true } }),
    prisma.user.findMany({ where: { active: true }, orderBy: { name: "asc" } }),
  ]);
  return (
    <>
      <PageHead eyebrow="Jobs" title="WEEK_PLANS queue" lede="Run due jobs here or with npm run jobs. Both call the same processor." />
      <Flash error={query.error} notice={query.notice} processed={query.processed} completed={query.completed} failed={query.failed} />
      <form action={runJobsAction}>
        <button className="btn" type="submit">Run due jobs</button>
      </form>
      <form action={queueWeekJob} className="sheet">
        <h2>Queue a week</h2>
        <label className="field">
          <span>Teacher</span>
          <select name="userId">
            {people.map((person) => <option key={person.id} value={person.id}>{person.name} · {person.email}</option>)}
          </select>
        </label>
        <label className="field"><span>Any day in the week</span><input name="day" type="date" defaultValue={dayKey()} max={dayKey()} /></label>
        <button className="btn" type="submit">Queue WEEK_PLANS</button>
      </form>
      <div className="table-wrap sheet">
        <table>
          <thead><tr><th>When</th><th>Type</th><th>Status</th><th>By</th></tr></thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id}>
                <td><Link href={`/admin/jobs/${job.id}`}>{job.createdAt.toLocaleString("en-US")}</Link></td>
                <td>{job.type}</td>
                <td>{job.status}</td>
                <td>{job.createdBy?.email || "system"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
