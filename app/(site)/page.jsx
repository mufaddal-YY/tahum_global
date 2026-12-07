import Certifications from "@/components/Common/Certifications";
import Cta from "@/components/Common/Cta";
import CategoriesBento from "@/components/HomePage/CategoriesBento";
import HeroBanner from "@/components/HomePage/HeroBanner";
import WhoWeAre from "@/components/HomePage/WhoWeAre";
import WhyChooseUs from "@/components/HomePage/WhyChooseUs";
import { getCertificationsData, getHomeData } from "@/sanity/fetchedData";
import {
  bagasseCategories,
  bagasseHero,
  getAllBagasseProducts,
} from "@/lib/bagasseData";

export const metadata = {
  title: "Tahum Global LLP | Exporters of Premium Bagasse Products",
  description:
    "Global standard exporters of premium bagasse tableware: compostable plates, bowls and meal trays in bulk, trusted by international buyers.",
};

export default async function Home() {
  const homeData = await getHomeData();
  const certificationData = await getCertificationsData();

  // Hero copy is bagasse-specific; everything else in the home doc stays from Sanity.
  const heroData = homeData.map((item) => ({
    ...item,
    headline: bagasseHero.headline,
    subHeadline: bagasseHero.subHeadline,
  }));

  return (
    <main>
      <HeroBanner homeData={heroData} productsData={getAllBagasseProducts()} />
      <CategoriesBento categoryData={bagasseCategories} />
      <WhoWeAre homeData={homeData} />
      <WhyChooseUs homeData={homeData} />
      <Certifications certificationData={certificationData} />
      <Cta />
    </main>
  );
}
