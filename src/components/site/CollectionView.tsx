import { site, collections, byHandles } from "@/lib/data";
import { Breadcrumb, Grid, Container } from "./ui";
import Link from "next/link";

export default function CollectionView({ c }: { c: (typeof collections)[number] }) {
  return (
    <>
      <Breadcrumb items={[{ title: c.name }]} banner={site.breadcrumbCollection} />
      <Container className="grid gap-8 py-10 lg:grid-cols-[1fr_3fr]">
        <aside>
          <h2 className="mb-3 border-b border-[#e5e5e5] pb-2 font-bold uppercase">Danh mục sản phẩm</h2>
          {site.nav[2].children!.map((l) => (
            <Link key={l.href} href={l.href} className={`block py-1.5 text-sm hover:text-[var(--brand)] ${l.href === "/" + c.handle ? "text-[var(--brand)]" : ""}`}>{l.title}</Link>
          ))}
        </aside>
        <div>
          <h1 className="mb-6 text-2xl font-bold uppercase text-[var(--ink)]">{c.name}</h1>
          <Grid items={byHandles(c.products)} cols="lg:grid-cols-3" />
        </div>
      </Container>
    </>
  );
}
