import Link from "next/link";
import { PageHead } from "@/components/article";
import { prisma } from "@/lib/db";
import { pageMeta } from "@/lib/seo";
import { SAMPLE_LESSONS } from "@/lib/sample-lessons";
import { planIsComplete } from "@/lib/plans";

export const metadata = pageMeta(
  "Lesson cards with a filed week count",
  "Plan Card keeps a lesson title, an objective sentence, and whole minutes. WEEK_PLANS files how many complete plans fall in the current week.",
);

async function loadQuotes() {
  try {
    return await prisma.testimonial.findMany({ where: { published: true }, orderBy: { sortOrder: "asc" } });
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const complete = SAMPLE_LESSONS.filter((lesson) => planIsComplete(lesson)).length;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Plan Card",
    applicationCategory: "EducationalApplication",
    description: "A teacher desk for lesson cards. A card is complete when the objective sentence is present and the minutes are greater than zero.",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD", description: "Chalk desk tier. No checkout runs inside this install." },
  };

  return (
    <div className="stack">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="grid-2">
        <PageHead
          eyebrow="Chalk white · green board edge"
          title="Write the lesson. File the week."
          lede="A plan card holds a title, one objective sentence, and whole minutes. It is complete only when the sentence is there and the minutes are greater than zero. WEEK_PLANS files how many complete plans fall in the current week."
        />
        <article className="card hero-card">
          <p className="eyebrow">This week on a fresh desk</p>
          <p className="sum">{complete}</p>
          <p>Filed complete plans. Four cards sit on the board. One of them, The Water Cycle in a Closed Jar, has an empty objective and stays off the count.</p>
          <Link className="btn" href="/sample-week">See the sample week</Link>
        </article>
      </section>
      <section className="grid-3">
        {SAMPLE_LESSONS.map((lesson) => (
          <article key={lesson.title} className="card">
            <p className="eyebrow">{lesson.subject} · {lesson.grade}</p>
            <h2>{lesson.title}</h2>
            <p>{lesson.objective.trim() ? lesson.objective : "Objective still empty. This card is open."}</p>
            <p className="small muted">{lesson.minutes} minutes · {planIsComplete(lesson) ? "Complete" : "Open"}</p>
          </article>
        ))}
      </section>
      <section className="grid-3">
        {(await loadQuotes()).map((quote) => (
          <blockquote key={quote.id} className="card">
            <p>{quote.quote}</p>
            <p className="small muted">{quote.name}, {quote.role}</p>
          </blockquote>
        ))}
      </section>
      <section className="sheet">
        <h2>What the desk will not do</h2>
        <p>There is no checkout, no outbound email, no file upload, and no live model. Jobs run in the SQLite queue when you press Run due jobs or type npm run jobs. The flag planEnabled turns filing on or off without deleting cards.</p>
        <div className="actions">
          <Link className="btn" href="/register">Open a teacher desk</Link>
          <Link className="btn-ghost" href="/how-it-works">How a card becomes a count</Link>
        </div>
      </section>
    </div>
  );
}
