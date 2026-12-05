import { PageHead } from "@/components/article";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "The lesson card",
  "Each Plan Card record is a title, an objective sentence, whole minutes, a subject, a grade, and the date you plan to teach it.",
);

export default function TheCardPage() {
  return (
    <article className="prose">
      <PageHead
        eyebrow="The card"
        title="Title, sentence, minutes"
        lede="Those three fields decide whether a plan is complete. Subject, grade, and date keep the card findable."
      />
      <p>The title is the lesson, two to 120 characters. The objective is either empty or a sentence of 12 to 400 characters. Minutes are a whole number from 0 to 240. The date cannot sit in the future, because the week job files plans that fall on days that have already arrived.</p>
      <h2>Complete means both</h2>
      <p>A non-empty objective and minutes greater than zero. Either condition alone is not enough. The Water Cycle in a Closed Jar is seeded at 35 minutes with an empty objective, so it remains open.</p>
      <h2>What you can change later</h2>
      <p>Editing a card queues WEEK_PLANS for the new week and, if the date moved, for the old week too. Removing a card does the same, so the filed count can drop when a complete plan leaves the week.</p>
    </article>
  );
}
