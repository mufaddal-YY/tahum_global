"use client";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import Link from "next/link";
import { AlignJustify } from "lucide-react";

const MobileNav = ({ categoryData }) => {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <AlignJustify className="text-primary cursor-pointer" />
      </SheetTrigger>
      <SheetContent className="z-[1001] bg-primary">
        <SheetTitle></SheetTitle>
        <div className="grid py-4 mt-4 list-none space-y-2 ">
          <Link
            href={"/"}
            className="text-md font-semibold text-white px-4 py-2 ease-in-out">
            <SheetClose>Home</SheetClose>
          </Link>

          {categoryData?.map((items) => (
            <Link
              key={items?.slug}
              href={`/categories/${items?.slug}`}
              className="text-md font-semibold text-white px-4 py-2">
              <SheetClose>{items?.headline}</SheetClose>
            </Link>
          ))}

          {/* <Link
            href={"/blog"}
            className="text-md font-semibold text-white px-4 py-2">
            <SheetClose>Blog</SheetClose>
          </Link> */}

          {/* <Link
            href={"/contact"}
            className="text-md font-semibold text-white px-4 py-2">
            <SheetClose>Contact</SheetClose>
          </Link> */}
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNav;
