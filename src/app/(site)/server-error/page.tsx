import Link from "next/link";
import { PageHead } from "@/components/article";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Server error", "Plan Card could not finish a request. Cards already saved stay in the database.");

export default function ServerErrorPage() {
  return (
    <div className="stack">
      <PageHead eyebrow="Server error" title="The desk could not finish that request" lede="Reload the page you were on. If you were filing a week, run the jobs again from admin or with npm run jobs." />
      <p>A failure on this screen does not delete lesson cards. The filed count changes only when WEEK_PLANS completes.</p>
      <Link className="btn" href="/">Return home</Link>
    </div>
  );
}
