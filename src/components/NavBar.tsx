"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { APP_NAME } from "@/lib/site";

type Item = { href: string; label: string; icon: React.ReactNode };

const svg = (d: string) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={d} />
  </svg>
);

const ITEMS: Item[] = [
  { href: "/dashboard", label: "Dashboard", icon: svg("M3 12l9-9 9 9M5 10v10h5v-6h4v6h5V10") },
  { href: "/posts", label: "Post to TikTok", icon: svg("M12 19V5M5 12l7-7 7 7") },
  { href: "/schedule", label: "Schedule", icon: svg("M8 2v4M16 2v4M3 9h18M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z") },
  { href: "/accounts", label: "Accounts", icon: svg("M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8") },
];

// Kept under the old file name so the app layout import does not change; it renders a left sidebar.
export default function NavBar({ email }: { email: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  const brand = (
    <Link href="/dashboard" className="flex items-center gap-2.5 font-semibold" onClick={() => setOpen(false)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/icon.png" alt="" width={30} height={30} className="rounded-lg" />
      <span className="text-base tracking-tight">{APP_NAME}</span>
    </Link>
  );

  return (
    <>
      {/* Mobile top bar */}
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-black/10 bg-surface/80 px-4 py-3 backdrop-blur md:hidden dark:border-white/10">
        {brand}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg border border-black/15 px-3 py-1.5 text-sm dark:border-white/15"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && <div className="fixed inset-0 z-30 bg-black/50 md:hidden" onClick={() => setOpen(false)} aria-hidden />}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-black/10 bg-surface px-4 py-5 transition-transform md:translate-x-0 dark:border-white/10 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="px-2">{brand}</div>

        <nav className="mt-8 flex flex-1 flex-col gap-1" aria-label="Main">
          {ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${
                isActive(item.href)
                  ? "bg-baby font-medium text-black"
                  : "text-black/70 hover:bg-baby-soft dark:text-white/70"
              }`}
            >
              {item.icon}
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="border-t border-black/10 pt-4 dark:border-white/10">
          <Link
            href="/settings"
            onClick={() => setOpen(false)}
            title="Settings"
            className="block truncate px-2 text-xs text-black/60 hover:underline dark:text-white/60"
          >
            {email}
          </Link>
          <button
            type="button"
            onClick={async () => {
              // redirect:false so the browser (not the server's internal host) decides where to go
              await signOut({ redirect: false });
              window.location.href = "/";
            }}
            className="mt-2 w-full rounded-lg border border-black/15 px-3 py-2 text-sm hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/10"
          >
            Sign out
          </button>
        </div>
      </aside>
    </>
  );
}
