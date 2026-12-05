import { PageHead } from "@/components/article";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Plan Card accessibility",
  "Keyboard access, contrast, labels, and the chalk white and green board themes.",
);

export default function AccessibilityPage() {
  return (
    <article className="prose">
      <PageHead eyebrow="Accessibility" title="Chalk you can read, a board you can switch" lede="The desk is HTML forms and tables. The green edge is a border, not the only way a state is named." />
      <p>Light theme uses chalk white with dark green text and a green board edge. Dark theme uses the green board with chalk text. Switch them with the button in the header. The choice is saved in this browser.</p>
      <p>Every form control has a visible label. Focus is a green outline. Tables include headers. Complete and open are written as words, not only as color. A skip link jumps to the main content.</p>
      <p>If a page is hard to use, send a note from the contact form and name the screen. Staff read those notes in admin.</p>
    </article>
  );
}
