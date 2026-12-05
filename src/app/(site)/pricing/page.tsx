import Link from "next/link";
import { PageHead } from "@/components/article";
import { prisma } from "@/lib/db";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Plan Card pricing",
  "Chalk desk, Faculty, and School board are written prices. This install does not take payment.",
);

export default async function PricingPage() {
  const tiers = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div className="stack">
      <PageHead
        eyebrow="Pricing"
        title="Prices you can read. No checkout."
        lede="The numbers below are text on this install. Plan Card does not charge a card, open a cart, or send an invoice."
      />
      <div className="grid-3">
        {tiers.map((tier) => (
          <article key={tier.id} className="card" style={tier.highlighted ? { outline: "2px solid var(--edge)" } : undefined}>
            <p className="eyebrow">{tier.period}</p>
            <h2>{tier.name}</h2>
            <p className="sum" style={{ fontSize: "2.4rem" }}>{tier.price}</p>
            <p>{tier.description}</p>
            <ul>
              {tier.features.split("\n").map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <p>Ask for a faculty or board quote from the <Link href="/contact">contact form</Link>. The message is stored for staff. It is not emailed.</p>
    </div>
  );
}
