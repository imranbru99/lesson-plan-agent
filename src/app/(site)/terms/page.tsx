import { PageHead } from "@/components/article";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Plan Card terms",
  "Terms for using the Plan Card teacher desk, including roles and the local job queue.",
);

export default function TermsPage() {
  return (
    <article className="prose">
      <PageHead eyebrow="Terms" title="Use the desk as a planning record" lede="Plan Card is a local install for lesson cards and a weekly count. It is not a student information system." />
      <p>You are responsible for the lesson text you store. Do not put a student name, health detail, or other private record into an objective. The product has no field for that, and the terms ask you not to invent one in the sentence.</p>
      <p>Staff may correct cards. Only an admin may delete accounts or edit role permissions. Trying to do those as staff is refused by the server action.</p>
      <p>Pricing text is informational. Submitting a contact note does not create a subscription. Jobs run when someone on this install runs them.</p>
    </article>
  );
}
