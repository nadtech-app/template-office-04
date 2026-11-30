/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { site, articles, byHandles, vnd } from "@/lib/data";
import { SectionTitle, Grid, ArticleCard, Container, ProductCard } from "@/components/site/ui";
import Tabs from "@/components/site/Tabs";

const h = site.home;

export default function Home() {
  return (
    <>
      <Link href="/collections/all" className="block">
        <picture>
          <source media="(max-width: 567px)" srcSet={site.slider.mobile} />
          <img src={site.slider.desktop} alt="Claten" className="w-full" />
        </picture>
      </Link>

      <Container className="grid grid-cols-2 gap-6 py-12 lg:grid-cols-4">
        {site.services.map((s) => (
          <div key={s.title} className="flex flex-col items-center gap-3 text-center md:flex-row md:text-left">
            <img src={s.icon} alt={s.title} className="h-12 w-12" />
            <div><h3 className="font-bold text-[var(--ink)]">{s.title}</h3><p className="mt-1 text-xs text-[#777]">{s.text}</p></div>
          </div>
        ))}
      </Container>

      <Container className="py-8">
        <SectionTitle title="Danh mục sản phẩm" />
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {site.categories.map((c) => (
            <div key={c.href} className="group">
              <Link href={c.href} className="block overflow-hidden"><img src={c.image} alt={c.title} loading="lazy" className="aspect-[575/450] w-full object-cover transition duration-500 group-hover:scale-105" /></Link>
              <h3 className="mt-3 font-semibold"><Link href={c.href} className="hover:text-[var(--brand)]">{c.title}</Link></h3>
              <Link href={c.href} className="text-sm text-[var(--brand)]">Xem thêm →</Link>
            </div>
          ))}
        </div>
      </Container>

      <Container className="py-12">
        <SectionTitle title="Top sản phẩm bán chạy" />
        <Tabs tabs={h.tabs.map((t) => ({ title: t.title, items: byHandles(t.products) }))} />
      </Container>

      <section className="bg-[#F6F6F6] py-12">
        <Container>
          <SectionTitle title="Flash sale hàng tuần" href="/san-pham-khuyen-mai" />
          <div className="grid gap-6 md:grid-cols-2">
            {byHandles(h.flashSale).map((p) => (
              <div key={p.handle} className="grid items-center gap-6 bg-white p-6 sm:grid-cols-[2fr_3fr]">
                <Link href={`/${p.handle}`}><img src={p.images[0]} alt={p.name} loading="lazy" className="w-full" /></Link>
                <div>
                  <Link href={`/${p.handle}`} className="text-lg font-semibold hover:text-[var(--brand)]">{p.name}</Link>
                  <p className="mt-2"><span className="mr-3 text-xl font-bold text-[var(--brand)]">{vnd(p.price)}</span>{p.compareAtPrice && <span className="text-[#AEAEAE] line-through">{vnd(p.compareAtPrice)}</span>}</p>
                  <p className="mt-3 text-sm text-[#555]">{p.summary}</p>
                  <Link href={`/${p.handle}`} className={`mt-4 inline-block px-6 py-2 text-sm font-semibold uppercase text-white ${p.available ? "bg-[var(--brand)]" : "bg-[#AEAEAE]"}`}>{p.available ? "Mua ngay" : "Hết hàng"}</Link>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Container className="py-12">
        <SectionTitle title="Đồng hồ nam" href="/dong-ho-nam" />
        <div className="mb-6 grid gap-6 md:grid-cols-2">
          <div className="hidden grid-cols-2 gap-6 md:grid">{byHandles(h.men).slice(0, 2).map((p) => <ProductCard key={p.handle} p={p} />)}</div>
          <img src={site.bannerMen} alt="Claten" loading="lazy" className="w-full object-cover" />
        </div>
        <Grid items={byHandles(h.men).slice(2)} />
      </Container>

      <Container className="py-12">
        <SectionTitle title="Đồng hồ nữ" href="/dong-ho-nu" />
        <Grid items={byHandles(h.women)} cols="lg:grid-cols-3" />
      </Container>

      <Container className="py-12">
        <SectionTitle title="Phụ kiện" href="/phu-kien" />
        <div className="grid gap-6 md:grid-cols-2">
          <img src={site.bannerAccessory} alt="Claten" loading="lazy" className="w-full object-cover md:order-2" />
          <div className="grid grid-cols-2 content-start gap-6">{byHandles(h.accessory).map((p) => <ProductCard key={p.handle} p={p} />)}</div>
        </div>
      </Container>

      <Container className="py-12">
        <SectionTitle title="Tin tức" href="/tin-tuc" />
        <div className="grid gap-8 md:grid-cols-3">{articles.slice(0, 3).map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
      </Container>

      <Container className="grid grid-cols-2 gap-6 py-8 md:grid-cols-5">
        {site.brands.map((b) => <img key={b} src={b} alt="Claten" loading="lazy" className="mx-auto" />)}
      </Container>
    </>
  );
}
