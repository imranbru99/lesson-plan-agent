"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "Georgia, serif", background: "#f6f3ea", color: "#1a2b22", margin: 0 }}>
        <main id="main" style={{ width: "min(720px, calc(100% - 2rem))", margin: "3rem auto" }}>
          <h1>Plan Card needs a fresh start</h1>
          <p>The app shell failed to render. Reload the page. If you were filing a week, run the jobs again after the desk is back.</p>
          <button type="button" onClick={() => reset()} style={{ background: "#1f6b45", color: "#f6f3ea", border: 0, padding: "0.6rem 0.9rem" }}>
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
