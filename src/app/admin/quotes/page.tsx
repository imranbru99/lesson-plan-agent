import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { saveQuote } from "@/server/content-actions";
import { requirePermission } from "@/server/session";

export default async function QuotesPage({ searchParams }: { searchParams: Promise<{ error?: string; notice?: string }> }) {
  const query = await searchParams;
  await requirePermission("content.write");
  const quotes = await prisma.testimonial.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <>
      <PageHead eyebrow="Quotes" title="Sample desk voices" lede="These lines are sample notes stored with the install. They are not live reviews." />
      <Flash error={query.error} notice={query.notice} />
      {quotes.map((quote) => (
        <form key={quote.id} action={saveQuote} className="sheet">
          <input type="hidden" name="id" value={quote.id} />
          <label className="field"><span>Name</span><input name="name" defaultValue={quote.name} /></label>
          <label className="field"><span>Role</span><input name="role" defaultValue={quote.role} /></label>
          <label className="field"><span>Quote</span><textarea name="quote" defaultValue={quote.quote} /></label>
          <label className="choice"><input type="checkbox" name="published" value="yes" defaultChecked={quote.published} /> Show on the home page</label>
          <button className="btn" type="submit">Save quote</button>
        </form>
      ))}
    </>
  );
}
