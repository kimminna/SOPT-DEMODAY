import { getProjects } from "@repo/db";
import { ProductList } from "./_components/product-list/ProductList";

export const revalidate = 60;

export default async function ProductsPage() {
  const projects = await getProjects();

  return (
    <section>
      <h1 className="sr-only">프로젝트</h1>
      <ProductList projects={projects} />
    </section>
  );
}
