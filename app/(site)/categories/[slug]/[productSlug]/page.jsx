import { notFound } from "next/navigation";
import Cta from "@/components/Common/Cta";
import PageBanner from "@/components/Common/PageBanner";
import BagasseProductDetail from "@/components/Products/BagasseProductDetail";
import {
  bagasseCategories,
  getBagasseCategory,
  getBagasseProduct,
} from "@/lib/bagasseData";

export const dynamicParams = false;

export function generateStaticParams() {
  return bagasseCategories.flatMap((c) =>
    c.products.map((p) => ({ slug: c.slug, productSlug: p.productSlug }))
  );
}

export async function generateMetadata({ params }) {
  const { slug, productSlug } = await params;
  const product = getBagasseProduct(slug, productSlug);
  if (!product) return {};
  return {
    title: `${product.productTitle} | Bagasse ${getBagasseCategory(slug).headline} | Tahum Global LLP`,
    description: `${product.description} ${product.dimensions}, ${product.weight}. Bulk export of compostable bagasse tableware.`,
  };
}

const ProductPage = async ({ params }) => {
  const { slug, productSlug } = await params;
  const category = getBagasseCategory(slug);
  const product = getBagasseProduct(slug, productSlug);
  if (!category || !product) notFound();

  return (
    <main>
      <PageBanner headline={product.productTitle} subHeadline={product.subTitle} />
      <BagasseProductDetail category={category} product={product} />
      <Cta />
    </main>
  );
};

export default ProductPage;
