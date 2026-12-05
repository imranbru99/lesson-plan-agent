import { Flash } from "@/components/flash";
import { PageHead } from "@/components/article";
import { pageMeta } from "@/lib/seo";
import { registerAction } from "@/server/auth-actions";

export const metadata = pageMeta("Open a Plan Card desk", "Register a teacher account. New accounts are teachers and can write their own lesson cards.");

export default async function RegisterPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const query = await searchParams;
  return (
    <div className="stack">
      <PageHead eyebrow="Register" title="Open a teacher desk" lede="A new account is a USER. It can save cards, read this week's filed count, and download a personal CSV." />
      <Flash error={query.error} />
      <form action={registerAction} className="sheet">
        <label className="field"><span>Name</span><input name="name" required minLength={2} maxLength={80} /></label>
        <label className="field"><span>Email</span><input name="email" type="email" required /></label>
        <label className="field"><span>Password</span><input name="password" type="password" required minLength={8} autoComplete="new-password" /></label>
        <label className="field"><span>Confirm password</span><input name="confirm" type="password" required minLength={8} autoComplete="new-password" /></label>
        <button className="btn" type="submit">Create the desk</button>
      </form>
    </div>
  );
}
