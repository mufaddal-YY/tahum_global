import Image from "next/image";
import { Button } from "../ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const HeroProductSlider = ({
  thumbnailImage,
  productTitle,
  productSlug,
  categorySlug,
  categoryName,
}) => {
  return (
    <div className="w-full rounded-2xl border border-white bg-white/10 backdrop-blur-md p-2 flex items-center gap-4">
      {/* Product Image */}
      <div
        className="bg-white rounded-xl overflow-hidden relative flex-shrink-0"
        style={{ width: "150px", height: "150px" }}>
        <Image
          src={thumbnailImage}
          alt={productTitle}
          fill
          sizes="150px"
          className="object-cover"
          style={{ borderRadius: "0.75rem" }}
        />
      </div>

      {/* Text Content — min-w-0 lets the title truncate instead of overflowing */}
      <div className="flex flex-col justify-between min-w-0 flex-1 pr-2">
        <div>
          <div className="mb-2">
            <Button
              variant="secondary"
              size="xs"
              className="bg-white/20 text-white border-white/30 hover:bg-white/30 text-xs px-2 py-1 h-auto">
              {categoryName}
            </Button>
          </div>
          <h2
            className="text-md font-semibold text-white mb-2 truncate"
            title={productTitle}>
            {productTitle}
          </h2>
        </div>

        <Link href={`/categories/${categorySlug}/${productSlug}`}>
          <Button
            size="xs"
            variant="link"
            className="self-start text-white cursor-pointer text-xs px-0">
            View Details <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default HeroProductSlider;
