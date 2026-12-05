import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { saveTier } from "@/server/content-actions";
import { requirePermission } from "@/server/session";

export default async function PricingAdminPage({ searchParams }: { searchParams: Promise<{ error?: string; notice?: string }> }) {
  const query = await searchParams;
  await requirePermission("content.write");
  const tiers = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <>
      <PageHead eyebrow="Pricing" title="Text only" lede="Saving a tier does not open a checkout." />
      <Flash error={query.error} notice={query.notice} />
      {tiers.map((tier) => (
        <form key={tier.id} action={saveTier} className="sheet">
          <input type="hidden" name="id" value={tier.id} />
          <label className="field"><span>Name</span><input name="name" defaultValue={tier.name} /></label>
          <div className="grid-2">
            <label className="field"><span>Price</span><input name="price" defaultValue={tier.price} /></label>
            <label className="field"><span>Period</span><input name="period" defaultValue={tier.period} /></label>
          </div>
          <label className="field"><span>Description</span><textarea name="description" defaultValue={tier.description} /></label>
          <label className="field"><span>Features, one per line</span><textarea name="features" defaultValue={tier.features} /></label>
          <label className="choice"><input type="checkbox" name="highlighted" value="yes" defaultChecked={tier.highlighted} /> Highlight on the public page</label>
          <button className="btn" type="submit">Save {tier.name}</button>
        </form>
      ))}
    </>
  );
}
