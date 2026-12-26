import type { Metadata } from "next";
import { BrandCard } from "@/components/BrandCard";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { getAllBrands } from "@/lib/landingApi";

export const metadata: Metadata = { title: "همه برندها — کارنو" };
export const dynamic = "force-dynamic";

export default async function BrandsPage() {
  const brands = await getAllBrands();

  return (
    <>
      <Navbar />
      <main className="min-h-screen pb-20 pt-[110px]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <h1 className="mb-8 text-2xl font-black text-stone-800 sm:text-3xl">همه برندها</h1>
          {brands.length === 0 ? (
            <p className="text-sm text-stone-400">برندی برای نمایش وجود ندارد.</p>
          ) : (
            <div className="grid grid-cols-3 gap-3.5 sm:grid-cols-4 lg:grid-cols-6">
              {brands.map((brand) => (
                <BrandCard key={brand.id} brand={brand} />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
