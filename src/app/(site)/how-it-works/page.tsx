import { PageHead } from "@/components/article";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "How Plan Card works",
  "Save a lesson card, then let WEEK_PLANS count the complete plans that fall in the current Monday-to-Sunday week.",
);

export default function HowPage() {
  return (
    <article className="prose">
      <PageHead
        eyebrow="How it works"
        title="From a chalk card to a filed count"
        lede="Four steps, and the last one is a number you can read again next Monday."
      />
      <h2>1. Name the lesson</h2>
      <p>Use the title you would write on the board. Photosynthesis in a Leaf Disk, Equivalent Fractions on a Number Line, and Writing a Claim with a Quoted Detail are the complete samples.</p>
      <h2>2. Write one sentence</h2>
      <p>The objective says what students will do. It must end with a period, question mark, or exclamation mark when you fill it in. Leaving it blank is allowed, and it keeps the card open.</p>
      <h2>3. Set whole minutes</h2>
      <p>Type an integer from 0 to 240. Forty-five is 45. A decimal is rejected. Zero minutes, like an empty objective, means the card is not complete.</p>
      <h2>4. File the week</h2>
      <p>WEEK_PLANS looks at cards dated inside the current Monday-through-Sunday span. It files how many of those cards are complete. The sample week files 3. Run the queue with npm run jobs or the admin button.</p>
    </article>
  );
}
