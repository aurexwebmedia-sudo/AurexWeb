import { Link, NavLink } from "react-router";

import { cn } from "~/lib/utils";

const links = [
  { to: "/admin", label: "Overview", end: true },
  { to: "/admin/leads", label: "Leads" },
  { to: "/admin/insights", label: "Insights" },
];

export function AdminLayout({
  children,
  email,
}: {
  children: React.ReactNode;
  email: string;
}) {
  return (
    <div className="min-h-dvh bg-[#f7f5f1] text-ink">
      <header className="border-b border-border bg-[#faf8f5]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4">
          <div className="flex items-center gap-8">
            <Link to="/admin" className="font-sans font-semibold text-2xl">
              Aurex Admin
            </Link>
            <nav className="hidden gap-4 md:flex">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    cn(
                      "text-sm tracking-wide",
                      isActive ? "text-ink" : "text-ink/50 hover:text-ink",
                    )
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <span className="hidden text-ink/50 sm:inline">{email}</span>
            <Link to="/en" className="text-ink/60 hover:text-ink">
              View site
            </Link>
            <FormLogout />
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-5 py-10">{children}</main>
    </div>
  );
}

function FormLogout() {
  return (
    <form method="post" action="/admin/logout">
      <button type="submit" className="text-ink/60 hover:text-ink">
        Log out
      </button>
    </form>
  );
}
