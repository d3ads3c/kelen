import { notFound } from "next/navigation";
import { getProduct, products } from "../../products";
import ProductDetails from "./product-details";

export function generateStaticParams() {
  return products.map(({ id }) => ({ id }));
}

export default async function ProductPage({
  params,
}: PageProps<"/products/[id]">) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) notFound();

  return <ProductDetails product={product} />;
}
