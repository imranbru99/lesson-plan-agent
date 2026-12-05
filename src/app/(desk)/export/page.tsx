import { PageHead } from "@/components/article";
import { can, requireUser } from "@/server/session";

export default async function ExportPage() {
  const user = await requireUser();
  const all = can(user, "export.plans");
  return (
    <>
      <PageHead
        eyebrow="CSV"
        title={all ? "Export every lesson card" : "Export your lesson cards"}
        lede="The file includes the date, title, subject, grade, minutes, objective, whether the card is complete, the week key, and the teacher email."
      />
      <article className="sheet">
        <p>Values that start with =, +, -, or @ are prefixed so a spreadsheet does not treat them as formulas.</p>
        <a className="btn" href="/api/plans/export">Download CSV</a>
      </article>
    </>
  );
}
