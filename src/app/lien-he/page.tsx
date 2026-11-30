import { Breadcrumb, Container } from "@/components/site/ui";
import { site } from "@/lib/data";

export const metadata = { title: "Liên hệ - Template Claten" };
const c = site.contact;
const field = "w-full border border-[#e5e5e5] px-4 py-3 text-sm outline-none focus:border-[var(--brand)]";

export default function Page() {
  return (
    <>
      <Breadcrumb items={[{ title: "Liên hệ" }]} />
      <Container className="grid gap-10 py-10 md:grid-cols-2">
        <div>
          <h1 className="mb-4 text-2xl font-bold uppercase">Liên hệ với chúng tôi</h1>
          <h2 className="mb-3 font-semibold">{c.company}</h2>
          <ul className="space-y-2 text-sm">
            <li>Địa chỉ: {c.address}</li>
            <li>Hotline: <a href={`tel:${c.phone}`} className="text-[var(--brand)]">{c.phoneDisplay}</a></li>
            <li>Email: <a href={`mailto:${c.email}`} className="text-[var(--brand)]">{c.email}</a></li>
            <li>Website: <a href={c.website} target="_blank" rel="noopener" className="text-[var(--brand)]">nadtech.app</a></li>
            <li>{c.hours}</li>
          </ul>
          <h3 className="mb-2 mt-8 font-semibold">Thông tin liên hệ</h3>
          <p className="mb-4 text-sm">Bạn hãy điền nội dung tin nhắn vào form dưới đây và gửi cho chúng tôi. Chúng tôi sẽ trả lời bạn sau khi nhận được.</p>
          {/* shortcut: mailto form, no backend; wire to an API route if real submissions are needed */}
          <form action={`mailto:${c.email}`} method="post" encType="text/plain" className="grid gap-3">
            <input name="name" required placeholder="Họ và tên" aria-label="Họ và tên" className={field} />
            <input name="email" type="email" required placeholder="Email" aria-label="Email" className={field} />
            <input name="phone" placeholder="Điện thoại" aria-label="Điện thoại" className={field} />
            <textarea name="message" required rows={5} placeholder="Nội dung" aria-label="Nội dung" className={field} />
            <button className="w-fit bg-[var(--brand)] px-8 py-3 text-sm font-semibold uppercase text-white">Gửi tin nhắn</button>
          </form>
        </div>
        <div>
          <h2 className="mb-4 font-semibold">Bản đồ cửa hàng</h2>
          <iframe title="Bản đồ" className="h-[450px] w-full border-0" loading="lazy" src="https://www.google.com/maps?q=10.8760099,106.6060001&z=15&output=embed" />
        </div>
      </Container>
    </>
  );
}
