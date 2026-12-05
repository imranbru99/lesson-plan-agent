import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { changePassword } from "@/server/account-actions";

export default async function AccountPage({ searchParams }: { searchParams: Promise<{ error?: string; notice?: string }> }) {
  const query = await searchParams;
  return (
    <>
      <PageHead eyebrow="Password" title="Change the desk password" lede="Use 8 to 80 characters and include a letter and a number." />
      <Flash error={query.error} notice={query.notice} />
      <form action={changePassword} className="sheet">
        <label className="field"><span>Current password</span><input name="current" type="password" required autoComplete="current-password" /></label>
        <label className="field"><span>New password</span><input name="password" type="password" required autoComplete="new-password" /></label>
        <label className="field"><span>Confirm new password</span><input name="confirm" type="password" required autoComplete="new-password" /></label>
        <button className="btn" type="submit">Update password</button>
      </form>
    </>
  );
}
