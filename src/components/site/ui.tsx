/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { type Product, vnd } from "@/lib/data";

export function SectionTitle({ title, href }: { title: string; href?: string }) {
  return (
    <h2 className="mb-12 text-center text-lg font-bold uppercase text-[var(--ink)] md:text-4xl">
      {href ? <Link href={href} className="title-line hover:text-[var(--brand)]">{title}</Link> : <span className="title-line">{title}</span>}
    </h2>
  );
}

export function ProductCard({ p }: { p: Product }) {
  const off = p.compareAtPrice && p.compareAtPrice > p.price ? Math.round((1 - p.price / p.compareAtPrice) * 100) : 0;
  return (
    <div className="group relative">
      {off > 0 && <span className="absolute right-2 top-2 z-10 bg-[var(--brand)] px-2 py-0.5 text-xs font-semibold text-white">- {off}%</span>}
      <Link href={`/${p.handle}`} className="block overflow-hidden bg-[#F6F6F6]">
        <img src={p.images[0]} alt={p.name} loading="lazy" className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105" />
      </Link>
      <div className="pt-3 text-center">
        <Link href={`/${p.handle}`} className="block truncate font-medium text-[var(--ink)] hover:text-[var(--brand)]">{p.name}</Link>
        <div className="mt-1 text-sm">
          {off > 0 && <span className="mr-2 text-[#AEAEAE] line-through">{vnd(p.compareAtPrice!)}</span>}
          <span className="font-semibold text-[var(--brand)]">{vnd(p.price)}</span>
        </div>
      </div>
    </div>
  );
}

export function Grid({ items, cols = "lg:grid-cols-4" }: { items: Product[]; cols?: string }) {
  if (!items.length) return <p className="py-8 text-center text-[#AEAEAE]">Không có sản phẩm nào trong danh mục này.</p>;
  return <div className={`grid grid-cols-2 gap-6 md:grid-cols-3 ${cols}`}>{items.map((p) => <ProductCard key={p.handle} p={p} />)}</div>;
}

export function Breadcrumb({ items, banner }: { items: { title: string; href?: string }[]; banner?: string }) {
  return (
    <>
      {banner && <img src={banner} alt="Claten" className="h-40 w-full object-cover md:h-auto" />}
      <nav className="bg-[#F5F5F5] py-3 text-sm" aria-label="Breadcrumb">
        <div className="mx-auto max-w-[1200px] px-4">
          <Link href="/" className="hover:text-[var(--brand)]">Trang chủ</Link>
          {items.map((i) => (
            <span key={i.title}> / {i.href ? <Link href={i.href} className="hover:text-[var(--brand)]">{i.title}</Link> : <span className="text-[var(--brand)]">{i.title}</span>}</span>
          ))}
        </div>
      </nav>
    </>
  );
}

export function ArticleCard({ a }: { a: { slug: string; title: string; image: string; author: string; date: string; excerpt: string } }) {
  return (
    <div>
      <Link href={`/${a.slug}`} className="block overflow-hidden"><img src={a.image} alt={a.title} loading="lazy" className="aspect-[3/2] w-full object-cover transition duration-500 hover:scale-105" /></Link>
      <h3 className="mt-4 font-semibold leading-snug text-[var(--ink)]"><Link href={`/${a.slug}`} className="hover:text-[var(--brand)]">{a.title}</Link></h3>
      <p className="mt-2 text-xs text-[#AEAEAE]"><span className="text-[var(--brand)]">{a.author}</span> · {a.date}</p>
      <p className="mt-2 line-clamp-3 text-sm text-[#555]">{a.excerpt}</p>
      <Link href={`/${a.slug}`} className="mt-3 inline-block text-sm font-semibold text-[var(--brand)]">Xem thêm →</Link>
    </div>
  );
}

export const Container = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`mx-auto max-w-[1200px] px-4 ${className}`}>{children}</div>
);
