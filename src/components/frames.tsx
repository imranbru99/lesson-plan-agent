import Link from "next/link";
import { DeskLine } from "@/components/article";
import { ThemeToggle } from "@/components/theme-toggle";
import { logoutAction } from "@/server/auth-actions";
import type { SessionUser } from "@/lib/types";

const siteLinks = [
  { href: "/the-card", label: "The card" },
  { href: "/the-week", label: "The week" },
  { href: "/sample-week", label: "Sample week" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/blog", label: "Journal" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function SiteFrame({
  user,
  companyName,
  children,
}: {
  user: SessionUser | null;
  companyName: string;
  children: React.ReactNode;
}) {
  return (
    <div className="site-wrap">
      <header className="topbar">
        <Link href="/" className="brand">
          <span className="logo-mark" aria-hidden="true" />
          <span>{companyName}</span>
        </Link>
        <div className="actions">
          <ThemeToggle />
          {user ? (
            <>
              <Link className="btn" href={user.role === "USER" ? "/desk" : "/admin"}>
                {user.role === "USER" ? "Desk" : "Admin"}
              </Link>
              <form action={logoutAction}>
                <button className="btn-ghost" type="submit">Sign out</button>
              </form>
            </>
          ) : (
            <>
              <Link className="btn-ghost" href="/login">Sign in</Link>
              <Link className="btn" href="/register">Open a desk</Link>
            </>
          )}
        </div>
      </header>
      <nav className="nav-row" aria-label="Public">
        <Link href="/">Home</Link>
        {siteLinks.map((link) => (
          <Link key={link.href} href={link.href}>{link.label}</Link>
        ))}
      </nav>
      <main id="main">{children}</main>
      <footer className="site-footer">
        <DeskLine />
        <nav className="nav-row" aria-label="Footer">
          <Link href="/about">About</Link>
          <Link href="/features">Features</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/disclaimer">Disclaimer</Link>
          <Link href="/accessibility">Accessibility</Link>
        </nav>
      </footer>
    </div>
  );
}

const deskLinks = [
  { href: "/desk", label: "Desk" },
  { href: "/plans", label: "Plans" },
  { href: "/plans/new", label: "New card" },
  { href: "/week", label: "This week" },
  { href: "/board", label: "Board" },
  { href: "/open", label: "Open cards" },
  { href: "/minutes", label: "Minutes" },
  { href: "/calendar", label: "Calendar" },
  { href: "/export", label: "CSV" },
  { href: "/notices", label: "Notices" },
  { href: "/guide", label: "Guide" },
  { href: "/profile", label: "Profile" },
  { href: "/account", label: "Password" },
];

export function DeskFrame({ user, children }: { user: SessionUser; children: React.ReactNode }) {
  return (
    <div className="site-wrap">
      <header className="desk-bar">
        <Link href="/desk" className="brand">
          <span className="logo-mark" aria-hidden="true" />
          <span>Plan Card desk</span>
        </Link>
        <div className="actions">
          <ThemeToggle />
          <span className="small muted">{user.name} · {user.role}</span>
          {user.role !== "USER" ? <Link className="btn-ghost" href="/admin">Admin</Link> : null}
          <form action={logoutAction}><button className="btn-ghost" type="submit">Sign out</button></form>
        </div>
      </header>
      <div className="desk-grid">
        <nav className="side-nav" aria-label="Desk">
          {deskLinks.map((link) => (
            <Link key={link.href} href={link.href}>{link.label}</Link>
          ))}
        </nav>
        <main id="main" className="stack">{children}</main>
      </div>
    </div>
  );
}

const adminLinks = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/plans", label: "Plans" },
  { href: "/admin/filings", label: "Filings" },
  { href: "/admin/charts", label: "Charts" },
  { href: "/admin/users", label: "Accounts" },
  { href: "/admin/roles", label: "Roles" },
  { href: "/admin/permissions", label: "Permissions" },
  { href: "/admin/jobs", label: "Jobs" },
  { href: "/admin/audit", label: "Audit" },
  { href: "/admin/settings", label: "Settings" },
  { href: "/admin/blog", label: "Journal" },
  { href: "/admin/messages", label: "Messages" },
  { href: "/admin/pricing", label: "Pricing" },
  { href: "/admin/quotes", label: "Quotes" },
  { href: "/admin/notices", label: "Notices" },
  { href: "/admin/media", label: "Media" },
];

export function AdminFrame({
  user,
  planOn,
  companyName,
  children,
}: {
  user: SessionUser;
  planOn: boolean;
  companyName: string;
  children: React.ReactNode;
}) {
  return (
    <div className="site-wrap">
      <header className="admin-bar">
        <Link href="/admin" className="brand">
          <span className="logo-mark" aria-hidden="true" />
          <span>{companyName} admin</span>
        </Link>
        <div className="actions">
          <ThemeToggle />
          <span className="small muted">{user.role} · planEnabled {planOn ? "on" : "off"}</span>
          <Link className="btn-ghost" href="/desk">Desk</Link>
          <form action={logoutAction}><button className="btn-ghost" type="submit">Sign out</button></form>
        </div>
      </header>
      <div className="admin-grid">
        <nav className="side-nav" aria-label="Admin">
          {adminLinks.map((link) => (
            <Link key={link.href} href={link.href}>{link.label}</Link>
          ))}
        </nav>
        <main id="main" className="stack">{children}</main>
      </div>
    </div>
  );
}
