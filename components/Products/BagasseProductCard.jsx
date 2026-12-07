import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "../ui/button";

const SpecRow = ({ label, value }) =>
  value ? (
    <div className="flex gap-2 text-sm">
      <span className="w-24 shrink-0 font-medium text-gray-500">{label}</span>
      <span className="text-gray-800 min-w-0 break-words">{value}</span>
    </div>
  ) : null;

const BagasseProductCard = ({ categorySlug, data }) => {
  const href = `/categories/${categorySlug}/${data?.productSlug}`;
  return (
    <div className="flex flex-col lg:flex-row h-full gap-4 rounded-2xl border-2 border-gray-100 overflow-hidden bg-white">
      <Link
        href={href}
        className="relative block w-full lg:w-1/2 h-[260px] sm:h-[300px] lg:h-auto lg:min-h-[320px] rounded-xl overflow-hidden shrink-0">
        <Image
          src={data?.image}
          alt={data?.productTitle}
          fill
          sizes="(max-width: 1024px) 100vw, 25vw"
          className="object-cover transform transition-transform duration-500 ease-in-out hover:scale-105"
        />
      </Link>

      <div className="flex flex-col w-full lg:w-1/2 justify-between px-4 py-3 min-w-0">
        <div className="text-left">
          <h4 className="text-xl lg:text-2xl font-semibold text-gray-800">
            {data?.productTitle}
          </h4>
          <p className="text-sm font-medium text-primary/70 italic pt-1">
            {data?.subTitle}
          </p>
          <p className="text-md py-2 font-regular text-gray-600">
            {data?.description}
          </p>
          <div className="flex flex-col gap-1 pt-1">
            <SpecRow label="SKU" value={data?.sku} />
            <SpecRow label="Dimensions" value={data?.dimensions} />
            <SpecRow label="Weight" value={data?.weight} />
          </div>
        </div>
        <div className="py-4">
          <Link href={href}>
            <Button
              size="lg"
              className="py-2 font-medium flex items-center gap-1 cursor-pointer">
              View details <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BagasseProductCard;
