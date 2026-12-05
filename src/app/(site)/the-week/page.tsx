import { PageHead } from "@/components/article";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "The week and WEEK_PLANS",
  "WEEK_PLANS files the number of complete lesson plans whose dates fall in the current Monday-to-Sunday week.",
);

export default function TheWeekPage() {
  return (
    <article className="prose">
      <PageHead
        eyebrow="The week"
        title="Monday through Sunday, then a count"
        lede="WEEK_PLANS does not average minutes and does not grade objectives. It counts complete cards inside the week."
      />
      <p>The week key is the Monday date. A card taught on Wednesday belongs to that Monday. A card taught last month belongs to the Monday of that earlier week and is not part of the filed count for this week.</p>
      <h2>The filed number</h2>
      <p>After the job runs, the desk stores completeCount and cardCount. completeCount is the filed count. On the sample teacher, completeCount is 3 and cardCount is 4, because the empty-objective card still falls in the week.</p>
      <h2>When the flag is off</h2>
      <p>planEnabled off makes the job finish with a skip sentence. Existing filings stay as they were. You can still read and edit cards. Turn the flag back on from admin settings when you want the queue to write counts again.</p>
    </article>
  );
}
