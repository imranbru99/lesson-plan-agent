"use client";

import Link from "next/link";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="main" className="site-wrap stack" style={{ padding: "2rem 0" }}>
      <p className="eyebrow">Plan Card</p>
      <h1>This page could not finish</h1>
      <p>The desk hit a problem while rendering. Your cards are still stored. Try the page again, or return home.</p>
      <div className="actions">
        <button className="btn" type="button" onClick={() => reset()}>Try again</button>
        <Link className="btn-ghost" href="/">Home</Link>
      </div>
    </main>
  );
}
