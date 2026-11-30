/* eslint-disable @next/next/no-img-element */
import { notFound } from "next/navigation";
import Link from "next/link";
import CollectionView from "@/components/site/CollectionView";
import { Breadcrumb, Container, Grid } from "@/components/site/ui";
import { products, articles, collections, findProduct, findArticle, findCollection, byHandles, site, vnd } from "@/lib/data";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return [...products.map((p) => p.handle), ...articles.map((a) => a.slug), ...collections.filter((c) => !c.handle.includes("/")).map((c) => c.handle)].map((slug) => ({ slug }));
}
export async function generateMetadata({ params }: P) {
  const { slug } = await params;
  const t = findProduct(slug)?.name ?? findArticle(slug)?.title ?? findCollection(slug)?.name;
  return { title: `${t} - Template Claten` };
}

export default async function Page({ params }: P) {
  const { slug } = await params;
  const c = findCollection(slug);
  if (c) return <CollectionView c={c} />;
  const p = findProduct(slug);
  if (p) {
    const coll = collections.find((x) => x.handle !== "collections/all" && x.products.includes(p.handle));
    const related = byHandles((coll?.products ?? []).filter((h) => h !== p.handle)).slice(0, 4);
    return (
      <>
        <Breadcrumb items={[...(coll ? [{ title: coll.name, href: "/" + coll.handle }] : []), { title: p.name }]} />
        <Container className="grid gap-10 py-10 md:grid-cols-2">
          <div className="grid gap-3">
            <img src={p.images[0]} alt={p.name} className="w-full bg-[#F6F6F6]" />
            <div className="grid grid-cols-4 gap-3">{p.images.slice(1).map((src) => <img key={src} src={src} alt={p.name} loading="lazy" className="w-full bg-[#F6F6F6]" />)}</div>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[var(--ink)]">{p.name}</h1>
            <p className="mt-2 text-sm">Tình trạng: <span className="text-[var(--brand)]">{p.available ? "Còn hàng" : "Hết hàng"}</span></p>
            <p className="mt-4"><span className="mr-3 text-2xl font-bold text-[var(--brand)]">{vnd(p.price)}</span>{p.compareAtPrice && p.compareAtPrice > p.price && <span className="text-[#AEAEAE] line-through">{vnd(p.compareAtPrice)}</span>}</p>
            <p className="mt-4 text-sm text-[#555]">{p.summary}</p>
            <a href={`tel:${site.contact.phone}`} className={`mt-6 inline-block px-8 py-3 text-sm font-semibold uppercase text-white ${p.available ? "bg-[var(--brand)]" : "bg-[#AEAEAE]"}`}>
              {p.available ? `Đặt mua: ${site.contact.phoneDisplay}` : "Hết hàng"}
            </a>
          </div>
        </Container>
        <Container>
          <h2 className="mb-4 border-b border-[#e5e5e5] pb-2 font-bold uppercase">Mô tả sản phẩm</h2>
          <div className="rte" dangerouslySetInnerHTML={{ __html: p.content }} />
          {related.length > 0 && <><h2 className="mb-6 mt-12 text-center text-2xl font-bold uppercase">Sản phẩm liên quan</h2><Grid items={related} /></>}
        </Container>
      </>
    );
  }
  const a = findArticle(slug);
  if (!a) notFound();
  return (
    <>
      <Breadcrumb items={[{ title: "Tin tức", href: "/tin-tuc" }, { title: a.title }]} banner={site.breadcrumbBlog} />
      <Container className="grid gap-10 py-10 lg:grid-cols-[3fr_1fr]">
        <article>
          <h1 className="text-2xl font-bold text-[var(--ink)]">{a.title}</h1>
          <p className="mt-2 text-xs text-[#AEAEAE]"><span className="text-[var(--brand)]">{a.author}</span> · {a.date}</p>
          <div className="rte mt-6" dangerouslySetInnerHTML={{ __html: a.content }} />
        </article>
        <aside>
          <h2 className="mb-3 border-b border-[#e5e5e5] pb-2 font-bold uppercase">Bài viết mới</h2>
          {articles.filter((x) => x.slug !== a.slug).slice(0, 5).map((x) => (
            <Link key={x.slug} href={`/${x.slug}`} className="mb-4 flex gap-3 text-sm hover:text-[var(--brand)]">
              <img src={x.image} alt={x.title} loading="lazy" className="h-16 w-24 shrink-0 object-cover" />{x.title}
            </Link>
          ))}
        </aside>
      </Container>
    </>
  );
}
