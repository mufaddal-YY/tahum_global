import Image from "next/image";
import { Button } from "../ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const HeroProductSlider = ({
  thumbnailImage,
  productTitle,
  subTitle,
  productSlug,
  categorySlug,
  categoryName,
}) => {
  return (
    <div className="w-full lg:w-3/4 lg:ml-auto rounded-2xl border border-white bg-white/10 backdrop-blur-md p-2 flex items-center gap-4">
      {/* Product Image */}
      <div
        className="bg-white rounded-xl overflow-hidden relative flex-shrink-0"
        style={{ width: "150px", height: "150px" }}>
        <Image
          src={thumbnailImage}
          alt="Product"
          fill
          className="object-cover"
          style={{ borderRadius: "0.75rem" }}
        />
      </div>

      {/* Text Content */}
      <div className=" flex flex-col justify-between">
        <div>
          <div className="mb-2">
            <Button
              variant="secondary"
              size="xs"
              className="bg-white/20 text-white border-white/30 hover:bg-white/30 text-xs px-2 py-1 h-auto">
              {categoryName}
            </Button>
          </div>
          <h2 className="text-md font-semibold text-white mb-2">
            {productTitle}
          </h2>
          <p className="text-xs text-white/80 mb-4">
            {subTitle?.split(" ").slice(0, 6).join(" ")}
            {subTitle?.split(" ").length > 6 && "..."}
          </p>
        </div>

        {/* Button */}
        <Link href={`/categories/${categorySlug}/${productSlug}`}>
          <Button
            size="xs"
            variant="link"
            className="self-start text-white cursor-pointer text-xs">
            View Details <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default HeroProductSlider;
