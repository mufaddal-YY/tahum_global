"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MdArrowForward } from "react-icons/md";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";
import { Dialog, DialogContent, DialogTrigger } from "../ui/dialog";
import EnquiryForm from "../Common/EnquiryForm";

const BagasseProductDetail = ({ category, product }) => {
  const specs = [
    ["SKU", product.sku],
    ["Weight", product.weight],
    ["Dimensions", product.dimensions],
    ["Pack Size", product.packSize],
    ["Material", "100% sugarcane bagasse (compostable)"],
  ].filter(([, v]) => v);

  const related = category.products
    .filter((p) => p.productSlug !== product.productSlug)
    .slice(0, 4);

  return (
    <main className="bg-white">
      <section className="pt-6 container">
        <nav
          aria-label="Breadcrumb"
          className="text-sm text-gray-500 flex flex-wrap items-center gap-1">
          <Link href="/" className="hover:text-primary">
            Home
          </Link>
          <span>/</span>
          <Link
            href={`/categories/${category.slug}`}
            className="hover:text-primary">
            {category.headline}
          </Link>
          <span>/</span>
          <span className="text-primary font-medium">
            {product.productTitle}
          </span>
        </nav>
      </section>

      <section className="py-[30px] lg:py-[50px] container">
        <div className="flex gap-2 flex-col lg:flex-row rounded-xl border-2 border-gray-100 shadow-custom">
          <div className="w-full lg:w-5/12 p-2">
            <div className="sticky-enquiry-form">
              <div className="relative w-full h-[280px] sm:h-[400px] lg:h-[460px] overflow-hidden rounded-lg">
                <Image
                  src={product.image}
                  alt={product.productTitle}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover rounded-lg transform transition-transform duration-500 ease-in-out hover:scale-105"
                />
              </div>
            </div>
          </div>

          <div className="rounded-xl w-full lg:w-7/12 p-2 lg:p-4">
            <h4 className="text-2xl lg:text-3xl py-4 text-primary font-semibold capitalize">
              Product Description
            </h4>
            <Separator className="my-2" />
            <p className="text-md text-gray-700 leading-relaxed py-2">
              {product.description}
            </p>

            <div className="my-4 bg-gray-50 p-2 lg:p-4 rounded-xl">
              <h5 className="text-xl font-semibold text-primary mb-3">
                Specifications
              </h5>
              <dl className="divide-y divide-gray-200 border border-gray-200 rounded-lg bg-white">
                {specs.map(([label, value]) => (
                  <div
                    key={label}
                    className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-3 py-2 text-sm">
                    <dt className="font-medium text-gray-500">{label}</dt>
                    <dd className="sm:col-span-2 text-gray-800 break-words">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="my-4 bg-gray-50 p-2 lg:p-4 rounded-xl">
              <h5 className="text-xl font-semibold text-primary mb-2">
                Popular Uses
              </h5>
              <p className="text-md text-gray-700 leading-relaxed">
                {product.uses}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 py-2">
              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    size="lg"
                    className="flex gap-2 text-white bg-primary font-semibold items-center cursor-pointer">
                    Enquire for Bulk Order <MdArrowForward />
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-h-[600px] overflow-y-scroll">
                  <EnquiryForm />
                </DialogContent>
              </Dialog>
              <Link href={`/categories/${category.slug}`}>
                <Button
                  size="lg"
                  variant="outline"
                  className="cursor-pointer font-semibold">
                  All {category.headline}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="pb-[50px] container">
          <h4 className="text-2xl lg:text-3xl mb-4 text-primary font-semibold">
            More {category.headline}
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {related.map((p) => (
              <Link
                key={p.productSlug}
                href={`/categories/${category.slug}/${p.productSlug}`}
                className="group rounded-xl border-2 border-gray-100 overflow-hidden">
                <div className="relative w-full h-[200px] overflow-hidden">
                  <Image
                    src={p.image}
                    alt={p.productTitle}
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-3 flex items-center justify-between gap-2">
                  <span className="font-semibold text-gray-800 truncate">
                    {p.productTitle}
                  </span>
                  <ArrowRight className="w-4 h-4 text-primary shrink-0" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
};

export default BagasseProductDetail;
