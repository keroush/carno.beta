import Link from "next/link";
import { BRAND_CARD_CLASS, BrandCard } from "@/components/BrandCard";
import { Reveal } from "@/components/Reveal";
import { getPopularBrands } from "@/lib/landingApi";
import { toPersianDigits } from "@/lib/persianNumber";

export async function BrandGrid() {
  const { brands, total } = await getPopularBrands();
  if (brands.length === 0) return null;

  return (
    <section id="brands" className="py-12 bg-white/80">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-2xl font-black text-stone-800 sm:text-2xl">برندهای محبوب</h2>
          {total !== null && (
            <p className="text-sm text-stone-400">از بین {toPersianDigits(total)} برند خودرویی انتخاب کنید</p>
          )}
        </div>

        <div className="grid grid-cols-3 gap-3.5 sm:grid-cols-4 lg:grid-cols-6">
          {brands.map((brand, index) => (
            <Reveal key={brand.id} delayMs={index * 30}>
              <BrandCard brand={brand} />
            </Reveal>
          ))}
          <Reveal delayMs={brands.length * 30}>
            <Link href="/brands" className={BRAND_CARD_CLASS}>
              <span className="text-xs font-bold text-orange">همه برندها</span>
              {total !== null && <span className="mt-0.5 text-[10px] text-stone-300">{toPersianDigits(total)} برند</span>}
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
