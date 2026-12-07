import Image from "next/image";
import PortableTextComponent from "@/components/ui/PortableTextComponent";
import { Separator } from "@/components/ui/separator";
import { getAboutData } from "@/sanity/fetchedData";

export async function generateMetadata() {
  const [about] = await getAboutData();
  return {
    title: about?.metaTitle
      ? `${about.metaTitle} | Tahum Global LLP`
      : "About Us | Tahum Global LLP",
    description: about?.metaDescription || undefined,
  };
}

const AboutPage = async () => {
  const aboutData = await getAboutData();

  return (
    <main className="items-center bg-white">
      <section className="py-[50px] container">
        {aboutData?.map((data) => (
          <article
            className="p-4 flex flex-col lg:flex-row gap-8"
            key={data?._id}>
            <div className={data?.aboutImage ? "w-full lg:w-1/2" : "w-full"}>
              <h4 className="mb-2 text-2xl lg:text-3xl text-primary font-semibold leading-snug lg:leading-snug">
                {data?.headline}
              </h4>
              <Separator className="my-4" />
              <PortableTextComponent content={data?.aboutContent} />
            </div>

            {data?.aboutImage && (
              <div className="relative w-full lg:w-1/2 h-[300px] lg:h-[480px] rounded-xl overflow-hidden">
                <Image
                  src={data.aboutImage}
                  alt={data?.headline || "About Tahum Global"}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            )}
          </article>
        ))}
      </section>
    </main>
  );
};

export default AboutPage;
