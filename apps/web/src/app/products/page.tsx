import { getProjects } from "@repo/db";
import { NavBar } from "@/components/layout/NavBar";
import { NAV_ITEMS } from "@/components/layout/navItems";
import { ProductList } from "./_components/product-list/ProductList";

export const revalidate = 60;

export default async function ProductsPage() {
  const projects = await getProjects();

  return (
    <>
      <NavBar items={NAV_ITEMS} />
      <section>
        <h1 className="sr-only">프로젝트</h1>
        <ProductList projects={projects} />
      </section>
    </>
  );
}
