import Image from "next/image";
import { PageHead } from "@/components/article";
import { planIsComplete } from "@/lib/plans";
import { pageMeta } from "@/lib/seo";
import { SAMPLE_LESSONS } from "@/lib/sample-lessons";

export const metadata = pageMeta(
  "Sample week of lesson cards",
  "Three complete lessons and one card with an empty objective. WEEK_PLANS files 3.",
);

export default function SampleWeekPage() {
  return (
    <div className="stack">
      <PageHead
        eyebrow="Sample week"
        title="Three complete lessons, one open card"
        lede="These are the cards seeded for the teacher account. They all fall in the current week. The filed count is 3."
      />
      <Image src="/brand/board-mark.svg" alt="Green board reading Filed count 3" width={320} height={180} />
      <div className="grid-2">
        {SAMPLE_LESSONS.map((lesson) => (
          <article key={lesson.title} className="card">
            <p className="eyebrow">{planIsComplete(lesson) ? "Complete" : "Open"}</p>
            <h2>{lesson.title}</h2>
            <p>{lesson.objective.trim() || "No objective sentence yet."}</p>
            <p className="small muted">{lesson.subject} · {lesson.grade} · {lesson.minutes} minutes</p>
          </article>
        ))}
      </div>
    </div>
  );
}
