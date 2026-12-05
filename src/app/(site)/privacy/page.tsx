import { PageHead } from "@/components/article";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Plan Card privacy",
  "What Plan Card stores about teachers, lesson cards, and contact notes, and what it does not collect.",
);

export default function PrivacyPage() {
  return (
    <article className="prose">
      <PageHead eyebrow="Privacy" title="What stays on this install" lede="Plan Card stores the account and the cards you type. It does not build a student file." />
      <h2>Accounts</h2>
      <p>A teacher account holds a name, email, password hash, optional phone, and a room note. The password is stored with bcrypt. The session is an httpOnly JWT signed with HS256. It lasts seven days.</p>
      <h2>Lesson cards</h2>
      <p>Titles, objectives, minutes, subjects, grades, and dates are the planning record. They are visible to you, and to staff and admins who review the school desk. They are not published on the public sample week, which uses the fixed sample set.</p>
      <h2>Messages and notices</h2>
      <p>Contact form text is stored with the name and email you typed. Week filings can create an in-app notice. Neither path sends mail.</p>
      <h2>What we do not collect</h2>
      <p>No student names, no attendance, no uploads, no payment details, and no prompts sent to a model.</p>
    </article>
  );
}
