import { PageHead } from "@/components/article";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Plan Card questions",
  "Answers about complete cards, the filed count, staff limits, and what Plan Card does not do.",
);

const items = [
  ["When is a plan complete?", "When the objective sentence is not empty and the minutes are a whole number greater than zero."],
  ["What does WEEK_PLANS file?", "How many complete plans for one teacher fall in the current Monday-to-Sunday week."],
  ["Why is the sample filed count 3?", "Three seeded lessons have sentences and minutes above zero. The Water Cycle in a Closed Jar has an empty objective, so it is the fourth card and not part of the count."],
  ["Can staff delete a teacher?", "No. The delete action refuses a staff session even if the form is posted by hand. Only an admin can delete users, and not the last active admin."],
  ["Can staff change a role?", "No. The role action refuses staff. Staff who edit an account keep the existing role."],
  ["Does the app email me?", "No. Contact notes and in-app notices stay in the database. There is no mail transport."],
  ["Is there a payment page?", "Pricing is readable text. There is no checkout."],
  ["Where do jobs run?", "In this process, against SQLite. npm run jobs and the admin button share one processor. Redis is not used."],
];

export default function FaqPage() {
  return (
    <div className="stack">
      <PageHead eyebrow="FAQ" title="Questions the desk already answers" />
      {items.map(([question, answer]) => (
        <article key={question} className="sheet">
          <h2>{question}</h2>
          <p>{answer}</p>
        </article>
      ))}
    </div>
  );
}
