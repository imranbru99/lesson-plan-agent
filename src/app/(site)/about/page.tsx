import { PageHead } from "@/components/article";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "About Plan Card",
  "Plan Card is a teacher desk for lesson titles, objective sentences, and whole minutes, with a weekly count of complete plans.",
);

export default function AboutPage() {
  return (
    <article className="prose">
      <PageHead
        eyebrow="About"
        title="A card for the lesson you mean to teach"
        lede="Plan Card started as a way to stop a planning notebook from mixing finished lessons with titles that still have no objective."
      />
      <p>Teachers already know the lesson name. What slips is the sentence: what students will do by the end of those minutes. Plan Card asks for that sentence beside the title and a whole number of minutes. If the sentence is missing, or the minutes are zero, the card stays open.</p>
      <p>The week job does not grade the lesson and does not watch a classroom. It counts complete cards dated Monday through Sunday and writes that number down. On the sample desk the filed count is 3.</p>
      <h2>Who it is for</h2>
      <p>A teacher uses the desk. Staff review cards across the school. An admin owns roles, account deletion, and the planEnabled flag. A student account is not part of this product.</p>
      <h2>Where it stays</h2>
      <p>Cards, filings, notices, and contact notes live in a SQLite file on this install. Nothing in the product calls a remote model or a payment processor.</p>
    </article>
  );
}
