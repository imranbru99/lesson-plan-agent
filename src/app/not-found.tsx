import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="site-wrap stack" style={{ padding: "2rem 0" }}>
      <p className="eyebrow">Missing card</p>
      <h1>That page is not on the board</h1>
      <p>The address does not match a public page, a desk view, or an admin screen.</p>
      <div className="actions">
        <Link className="btn" href="/">Back to Plan Card</Link>
        <Link className="btn-ghost" href="/contact">Contact the desk</Link>
      </div>
    </main>
  );
}
