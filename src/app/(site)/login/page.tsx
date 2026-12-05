import { Flash } from "@/components/flash";
import { PageHead } from "@/components/article";
import { pageMeta } from "@/lib/seo";
import { loginAction } from "@/server/auth-actions";

export const metadata = pageMeta("Sign in to Plan Card", "Sign in with your Plan Card teacher, staff, or admin account.");

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string; next?: string }> }) {
  const query = await searchParams;
  return (
    <div className="stack">
      <PageHead eyebrow="Sign in" title="Open your desk" lede="Teachers land on the desk. Staff and admins land in admin unless they were headed to a specific page." />
      <Flash error={query.error} />
      <form action={loginAction} className="sheet">
        <input type="hidden" name="next" value={query.next || ""} />
        <label className="field"><span>Email</span><input name="email" type="email" required autoComplete="username" /></label>
        <label className="field"><span>Password</span><input name="password" type="password" required autoComplete="current-password" /></label>
        <button className="btn" type="submit">Sign in</button>
      </form>
    </div>
  );
}
