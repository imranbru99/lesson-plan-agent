import { PageHead } from "@/components/article";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Plan Card disclaimer",
  "Plan Card counts complete lesson cards. It does not certify a curriculum, send email, take payment, or call a model.",
);

export default function DisclaimerPage() {
  return (
    <article className="prose">
      <PageHead eyebrow="Disclaimer" title="A count is not a certification" lede="The filed number says how many cards were complete in a week. It does not say the lessons were taught well." />
      <p>Plan Card does not replace a school curriculum, a pacing guide, or a supervisor review. Staff can read cards. The software does not score them.</p>
      <p>This install has no checkout, no email delivery, no file upload, no Redis, and no live model. If a price appears on the pricing page, it is text an admin can edit. Paying it happens outside the app, if it happens at all.</p>
      <p>Dates use the server local calendar. A week is Monday through Sunday. Cards dated outside that span stay in their own week.</p>
    </article>
  );
}
