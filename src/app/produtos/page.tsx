import { Catalog } from "@/components/home/Catalog";
import { getProducts } from "@/lib/products";

export const revalidate = 60;

export default async function ProdutosPage() {
  return <Catalog products={await getProducts()} active={null} />;
}
