import Image from "next/image";
import Link from "next/link";
import { mediaUrl } from "@/lib/media";
import { toPersianDigits } from "@/lib/persianNumber";
import type { BrandSummary } from "@/types/landing";

export const BRAND_CARD_CLASS =
  "shadow-bento flex h-full flex-col items-center justify-center rounded-2xl border border-transparent bg-white p-5 transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.03] hover:border-orange/10";

export function BrandCard({ brand }: { brand: BrandSummary }) {
  return (
    <Link href={`/brands/${brand.slug}`} className={BRAND_CARD_CLASS}>
      <span className="relative mb-3 flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-warm-50 text-orange">
        {brand.logo ? (
          <Image src={mediaUrl(brand.logo)} alt="" fill sizes="48px" className="object-contain p-1.5" />
        ) : (
          <span className="text-lg font-black">{brand.slug.slice(0, 2).toUpperCase()}</span>
        )}
      </span>
      <span className="text-center text-xs font-bold text-stone-700">{brand.name}</span>
      <span className="mt-0.5 text-[10px] text-stone-300">{toPersianDigits(brand.listings_count)} آگهی</span>
    </Link>
  );
}
