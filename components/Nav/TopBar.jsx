import React from "react";
import { MdCall, MdEmail } from "react-icons/md";
import Link from "next/link";

const TopBar = ({ contactData }) => {
  return (
    <main className="bg-primary w-full fixed top-0 z-[1000]">
      <section className="container p-2">
        {contactData?.map((data, idx) => (
          <article
            className="flex justify-center lg:justify-end items-center w-full"
            key={idx}>
            <div className="flex items-center gap-3 lg:gap-4">
              <Link
                target="_blank"
                className="flex gap-2 items-center text-sm sm:text-md font-medium text-white"
                href={`mailto:${data?.email}`}>
                <MdEmail /> Email us
              </Link>

              {/* Separator between email and phone */}
              <span
                aria-hidden="true"
                className="h-4 w-px bg-white/60 shrink-0"
              />

              <Link
                className="flex gap-2 items-center text-sm sm:text-md font-medium text-white whitespace-nowrap"
                href={`tel:${data?.contact}`}>
                <MdCall /> {data?.contact}
              </Link>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
};

export default TopBar;
