"use client";
import Image from "next/image";
import React from "react";
import Slider from "react-slick";
import { Button } from "../ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Dialog, DialogContent, DialogTrigger } from "../ui/dialog";
import EnquiryForm from "../Common/EnquiryForm";
import { bagasseCategoriesIntro } from "@/lib/bagasseData";

const CategoryTile = ({ cat, image }) => (
  <div className="relative w-full h-[300px] md:h-[250px] lg:h-[300px] rounded-xl overflow-hidden">
    <Image
      src={image || cat.thumbnailImage}
      alt={cat.headline}
      fill
      sizes="(max-width: 768px) 100vw, 33vw"
      className="object-cover transform transition-transform duration-500 ease-in-out hover:scale-105"
    />
    <Link
      href={`/categories/${cat.slug}`}
      className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-3/4">
      <Button
        variant="secondary"
        className="w-full h-12 bg-white cursor-pointer text-primary font-semibold px-4 py-3 rounded-lg shadow hover:bg-gray-50 transition-colors duration-200">
        {cat.headline}
      </Button>
    </Link>
  </div>
);

const CategoriesBento = ({ categoryData }) => {
  const settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    dots: false,
    lazyLoad: true,
    autoplay: true,
    autoplaySpeed: 3300,
    fade: true,
  };

  // Middle slider: a featured product shot per category (different from the side tiles).
  const featured = {
    plates: "/bagasse/11-inch-4-compartment-round-plate.jpg",
    bowls: "/bagasse/350-ml-round-bowl.jpg",
    trays: "/bagasse/4-compartment-rectangle-meal-tray.jpg",
  };

  const [first, second, third] = categoryData;

  return (
    <main className="bg-white" id="categories">
      <section className="container pt-[50px]">
        <div className="w-full">
          <h4 className="text-3xl lg:text-4xl mb-4 text-primary font-semibold">
            Categories we offer
          </h4>
          <p className="text-md w-full lg:w-3/4 mb-4 text-gray-600 font-regular">
            {bagasseCategoriesIntro}
          </p>
        </div>
      </section>

      <section className="container mx-auto pb-[50px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* First Column */}
        <div className="flex flex-col col-span-1 gap-4">
          {first && <CategoryTile cat={first} />}
          {second && <CategoryTile cat={second} />}
        </div>

        {/* Second Column (tall slider) */}
        <div className="flex-col justify-center col-span-1 lg:col-span-1 hidden md:flex lg:flex">
          <Slider {...settings} className="arrow-none">
            {categoryData.map((data) => (
              <div
                className="relative w-full h-[300px] md:h-[516px] lg:h-[616px] rounded-xl overflow-hidden"
                key={data.slug}>
                <Image
                  src={featured[data.slug] || data.thumbnailImage}
                  alt={data.headline}
                  fill
                  sizes="(max-width: 1024px) 50vw, 33vw"
                  className="object-cover transform transition-transform duration-500 ease-in-out hover:scale-105"
                />
                <Link
                  href={`/categories/${data.slug}`}
                  className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-3/4">
                  <Button
                    variant="secondary"
                    className="w-full h-12 bg-white text-primary cursor-pointer font-semibold px-6 py-3 rounded-lg shadow hover:bg-gray-50 transition-colors duration-200">
                    {data.headline}
                  </Button>
                </Link>
                <div className="absolute top-2 right-2 max-w-sm">
                  <Link href={`/categories/${data.slug}`}>
                    <Button
                      variant="secondary"
                      className="bg-white cursor-pointer items-center">
                      <ArrowRight />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </Slider>
        </div>

        {/* Third Column */}
        <div className="flex flex-col gap-4 col-span-1">
          {third && <CategoryTile cat={third} />}

          {/* Custom requirements tile */}
          <div className="relative w-full h-[300px] md:h-[250px] lg:h-[300px] rounded-xl overflow-hidden bg-primary text-white p-6 flex flex-col justify-between">
            <div>
              <h5 className="text-2xl font-semibold mb-3">
                Custom Bagasse Requirements?
              </h5>
              <p className="text-sm lg:text-md text-white/80 leading-relaxed">
                Need specific sizes, custom designs, private labelling or bulk
                quantities? We offer bagasse tableware tailored to your business
                and branding.
              </p>
            </div>
            <Dialog>
              <DialogTrigger asChild>
                <Button
                  variant="secondary"
                  className="w-full h-12 bg-white cursor-pointer text-primary font-semibold rounded-lg shadow hover:bg-gray-50">
                  Request Custom Quote <ArrowRight />
                </Button>
              </DialogTrigger>
              <DialogContent className="max-h-[600px] overflow-y-scroll">
                <EnquiryForm />
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </section>
    </main>
  );
};

export default CategoriesBento;
