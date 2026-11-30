import { Breadcrumb, Container } from "@/components/site/ui";

export const metadata = { title: "Giới thiệu - Template Claten" };
export default function Page() {
  return (
    <>
      <Breadcrumb items={[{ title: "Giới thiệu" }]} />
      <Container className="py-10">
        <h1 className="mb-4 text-2xl font-bold">Giới thiệu</h1>
        <p>Nội dung đang cập nhật.</p>
      </Container>
    </>
  );
}
