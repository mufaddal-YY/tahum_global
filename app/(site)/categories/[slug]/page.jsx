import { notFound } from "next/navigation";
import Cta from "@/components/Common/Cta";
import PageBanner from "@/components/Common/PageBanner";
import BagasseProductCard from "@/components/Products/BagasseProductCard";
import { bagasseCategories, getBagasseCategory } from "@/lib/bagasseData";

export const dynamicParams = false;

export function generateStaticParams() {
  return bagasseCategories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const category = getBagasseCategory(slug);
  if (!category) return {};
  return {
    title: `Bagasse ${category.headline} | Tahum Global LLP`,
    description: `${category.description} ${category.subHeadline}.`,
  };
}

const CategoryPage = async ({ params }) => {
  const { slug } = await params;
  const category = getBagasseCategory(slug);
  if (!category) notFound();

  return (
    <main>
      <PageBanner
        headline={`Bagasse ${category.headline}`}
        subHeadline={category.subHeadline}
      />
      <main className="bg-white">
        <section className="container pt-[40px] lg:pt-[50px]">
          <p className="text-md w-full lg:w-3/4 px-2 text-gray-600 font-regular">
            {category.description}
          </p>
        </section>
        <section className="pt-4 pb-[50px] container">
          <article className="flex flex-col lg:flex-row flex-wrap">
            {category.products.map((data) => (
              <div className="w-full lg:w-1/2 p-2" key={data.productSlug}>
                <BagasseProductCard categorySlug={category.slug} data={data} />
              </div>
            ))}
          </article>
        </section>
      </main>
      <Cta />
    </main>
  );
};

export default CategoryPage;
