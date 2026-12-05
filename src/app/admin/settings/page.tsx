import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { planEnabled, publicBrand } from "@/lib/settings";
import { saveSettings } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function SettingsPage({ searchParams }: { searchParams: Promise<{ error?: string; notice?: string }> }) {
  const query = await searchParams;
  await requirePermission("settings.write");
  const [brand, flag] = await Promise.all([publicBrand(), planEnabled()]);
  return (
    <>
      <PageHead eyebrow="Settings" title="Install name and planEnabled" lede="Turning the flag off skips WEEK_PLANS and leaves every filed count as it was." />
      <Flash error={query.error} notice={query.notice} />
      <form action={saveSettings} className="sheet">
        <label className="field"><span>Install name</span><input name="companyName" required defaultValue={brand.companyName} /></label>
        <label className="field"><span>Desk email shown on contact</span><input name="supportEmail" type="email" required defaultValue={brand.supportEmail} /></label>
        <label className="choice"><input type="checkbox" name="planEnabled" value="yes" defaultChecked={flag} /> planEnabled</label>
        <button className="btn" type="submit">Save settings</button>
      </form>
    </>
  );
}
