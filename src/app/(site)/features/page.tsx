import { PageHead } from "@/components/article";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Plan Card features",
  "Lesson cards, a week count, CSV export, a journal, dark and light chalk themes, and an admin queue for WEEK_PLANS.",
);

const features = [
  ["Lesson cards", "Title, objective sentence, whole minutes, subject, grade, and the date you plan to teach."],
  ["Complete rule", "A card counts only when the objective is non-empty and the minutes are greater than zero."],
  ["WEEK_PLANS", "Files how many complete plans fall in the current week for one teacher."],
  ["planEnabled", "A settings flag that skips filing and leaves the stored count alone."],
  ["CSV", "Download your cards, or every card if your role can export the school."],
  ["Journal", "Essays on the card, the week, whole minutes, and who can close an account."],
  ["Roles", "Admin, staff, and teacher. Staff cannot edit roles or delete users, including from a posted form."],
  ["Chalk and board", "A light chalk surface and a dark green board, with the green edge on both."],
];

export default function FeaturesPage() {
  return (
    <div className="stack">
      <PageHead eyebrow="Features" title="What is on the desk" lede="Every item below is in this install. Nothing here is a preview of a later release." />
      <div className="grid-2">
        {features.map(([title, body]) => (
          <article key={title} className="card">
            <h2>{title}</h2>
            <p>{body}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
