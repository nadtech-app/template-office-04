import { articles, site } from "@/lib/data";
import { ArticleCard, Breadcrumb, Container } from "@/components/site/ui";

export const metadata = { title: "Tin tức - Template Claten" };
export default function Page() {
  return (
    <>
      <Breadcrumb items={[{ title: "Tin tức" }]} banner={site.breadcrumbBlog} />
      <Container className="py-10">
        <h1 className="mb-8 text-2xl font-bold uppercase">Tin tức</h1>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">{articles.map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
      </Container>
    </>
  );
}
