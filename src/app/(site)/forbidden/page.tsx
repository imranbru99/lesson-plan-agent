import Link from "next/link";
import { PageHead } from "@/components/article";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Not allowed", "This Plan Card action is reserved for a different role.");

export default function ForbiddenPage() {
  return (
    <div className="stack">
      <PageHead eyebrow="Forbidden" title="That action stays with another role" lede="Staff cannot edit roles or delete users. Teachers cannot open admin. The server action refused the request." />
      <div className="actions">
        <Link className="btn" href="/desk">Back to the desk</Link>
        <Link className="btn-ghost" href="/">Home</Link>
      </div>
    </div>
  );
}
