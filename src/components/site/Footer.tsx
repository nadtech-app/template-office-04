import Link from "next/link";
import { site } from "@/lib/data";

const links = site.nav.map(({ title, href }) => ({ title, href }));
const c = site.contact;

export default function Footer() {
  return (
    <footer className="mt-16">
      <section className="bg-[var(--brand)] py-8 text-white">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-4 px-4 lg:flex-row lg:justify-between">
          <h2 className="text-xl font-bold uppercase">Nhận thông tin khuyến mãi từ chúng tôi</h2>
          <form action={`mailto:${c.email}`} method="post" encType="text/plain" className="flex w-full max-w-md">
            <input type="email" name="email" required placeholder="Nhập địa chỉ email" aria-label="Email" className="flex-1 px-4 py-3 text-sm text-black outline-none" />
            <button className="bg-[var(--ink)] px-6 text-sm font-semibold uppercase">Đăng ký</button>
          </form>
        </div>
      </section>
      <div className="bg-[#222] py-12 text-sm text-[#AEAEAE]">
        <div className="mx-auto grid max-w-[1200px] gap-8 px-4 md:grid-cols-3 lg:grid-cols-[5fr_2fr_2fr_3fr]">
          <div className="md:col-span-3 lg:col-span-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={site.logoFooter} alt={site.name} width={220} height={29} className="mb-5" />
            <ul className="space-y-2">
              <li>{c.company} — {c.address}</li>
              <li>{c.hours}</li>
              <li><strong className="text-white">Hotline</strong> <a href={`tel:${c.phone}`} className="text-[var(--brand)]">{c.phoneDisplay}</a></li>
              <li>Email: <a href={`mailto:${c.email}`} className="hover:text-white">{c.email}</a></li>
            </ul>
          </div>
          {["Về chúng tôi", "Hỗ trợ khách hàng", "Dịch vụ"].map((t) => (
            <div key={t}>
              <h4 className="mb-4 font-bold uppercase text-white">{t}</h4>
              {links.map((l) => <Link key={l.href} href={l.href} className="block py-1 hover:text-[var(--brand)]">{l.title}</Link>)}
            </div>
          ))}
        </div>
        <div className="mx-auto mt-6 flex max-w-[1200px] gap-3 px-4">
          <a href={c.facebook} target="_blank" rel="noopener" className="hover:text-white">Facebook</a>
          <a href={c.zalo} target="_blank" rel="noopener" className="hover:text-white">Zalo</a>
          <a href={c.website} target="_blank" rel="noopener" className="hover:text-white">nadtech.app</a>
        </div>
      </div>
      <div className="bg-[#1a1a1a] py-4 text-center text-xs text-[#AEAEAE]">
        <p>@ Bản quyền thuộc về {c.company}</p>
        <p className="mt-1"><a href="https://nadtech.app/">Design &amp; development by NAD</a> · <a href="https://maps.app.goo.gl/nGjwQy53cUoebNkU9">Google Maps</a></p>
      </div>
    </footer>
  );
}
