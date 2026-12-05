import { Flash } from "@/components/flash";
import { PageHead } from "@/components/article";
import { pageMeta } from "@/lib/seo";
import { publicBrand } from "@/lib/settings";
import { contactAction } from "@/server/auth-actions";

export const metadata = pageMeta(
  "Contact Plan Card",
  "Send a note to the Plan Card desk. The message is stored. It is not emailed.",
);

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ error?: string; notice?: string }> }) {
  const query = await searchParams;
  const brand = await publicBrand();
  return (
    <div className="stack">
      <PageHead eyebrow="Contact" title="Write the desk" lede={`Messages are saved for staff at ${brand.supportEmail}. Plan Card does not send email.`} />
      <Flash error={query.error} notice={query.notice} />
      <form action={contactAction} className="sheet">
        <label className="field"><span>Name</span><input name="name" required minLength={2} maxLength={80} /></label>
        <label className="field"><span>Email</span><input name="email" type="email" required /></label>
        <label className="field"><span>Subject</span><input name="subject" required minLength={3} maxLength={120} /></label>
        <label className="field"><span>Message</span><textarea name="message" required minLength={10} maxLength={4000} /></label>
        <button className="btn" type="submit">Save message</button>
      </form>
    </div>
  );
}
