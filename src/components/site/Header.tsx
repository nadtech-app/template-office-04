"use client";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/lib/data";

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-4 py-4">
        <Link href="/" aria-label={site.name}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={site.logo} alt={site.name} className="h-7 w-auto" />
        </Link>
        <nav className={`${open ? "flex" : "hidden"} absolute left-0 top-full w-full flex-col bg-white px-4 pb-4 shadow lg:static lg:flex lg:w-auto lg:flex-row lg:gap-8 lg:p-0 lg:shadow-none`}>
          {site.nav.map((n) => (
            <div key={n.href} className="group relative">
              <Link href={n.href} onClick={() => setOpen(false)}
                className={`block py-2 text-sm font-semibold uppercase hover:text-[var(--brand)] ${path === n.href ? "text-[var(--brand)]" : "text-[var(--ink)]"}`}>
                {n.title}
              </Link>
              {n.children && (
                <div className="hidden pl-4 lg:absolute lg:left-1/2 lg:top-full lg:w-[720px] lg:-translate-x-1/2 lg:grid-cols-4 lg:gap-3 lg:bg-white lg:p-6 lg:shadow-lg lg:group-hover:grid">
                  {n.children.map((c) => (
                    <Link key={c.href} href={c.href} onClick={() => setOpen(false)} className="block py-1 text-sm hover:text-[var(--brand)]">{c.title}</Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <form action="/collections/all" className="hidden md:block">
            <input name="query" placeholder="Tìm kiếm sản phẩm" aria-label="Tìm kiếm sản phẩm" className="w-44 border border-[#e5e5e5] px-3 py-1.5 text-sm outline-none focus:border-[var(--brand)]" />
          </form>
          <button className="lg:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M3 12h18M3 18h18" /></svg>
          </button>
        </div>
      </div>
    </header>
  );
}
