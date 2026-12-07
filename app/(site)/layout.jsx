import TopBar from "@/components/Nav/TopBar";
import "./globals.css";
import { Poppins } from "next/font/google";
import { Suspense } from "react";
import { Toaster } from "sonner";
import Header from "@/components/Nav/Header";
import Footer from "@/components/Nav/Footer";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { getContactData } from "@/sanity/fetchedData";
import { bagasseCategories } from "@/lib/bagasseData";
import ProgressBars from "@/components/Nav/ProgressBar";

const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export default async function RootLayout({ children }) {
  const categoryData = bagasseCategories;
  const contactData = await getContactData();
  return (
    <html lang="en">
      <body className={`${poppins.className}`}>
        <TopBar contactData={contactData} />
        <Header categoryData={categoryData} />
        <main className="mt-28">
          {children}
          <Toaster closeButton position="top-right" richColors />
        </main>
        <Footer contactData={contactData} categoryData={categoryData} />
        <Suspense>
          <ProgressBars />
        </Suspense>
      </body>
    </html>
  );
}
