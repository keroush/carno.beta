import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Pagination } from "@/components/dashboard/Pagination";
import { Footer } from "@/components/Footer";
import { RelatedListingCard } from "@/components/listing-detail/RelatedListingCard";
import { Navbar } from "@/components/Navbar";
import { ApiError } from "@/lib/apiError";
import { getBrand } from "@/lib/landingApi";
import { toPersianDigits } from "@/lib/persianNumber";
import { getSessionToken } from "@/lib/requireSession";
import { getSearchListings } from "@/lib/searchApi";

interface BrandPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string; model?: string }>;
}

async function loadBrand(slug: string) {
  try {
    return await getBrand(slug);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  }
}

export async function generateMetadata({ params }: BrandPageProps): Promise<Metadata> {
  const brand = await loadBrand((await params).slug);
  return {
    title: brand.meta_title ?? `${brand.name} — کارنو`,
    description: brand.meta_description ?? undefined,
  };
}

export default async function BrandPage({ params, searchParams }: BrandPageProps) {
  const brand = await loadBrand((await params).slug);
  const { page, model } = await searchParams;
  const modelId = Number(model) > 0 ? Number(model) : undefined;
  const token = await getSessionToken();
  const results = await getSearchListings(
    { brands: [brand.id], models: modelId ? [modelId] : undefined, page: Number(page) > 0 ? Number(page) : 1 },
    token ?? undefined,
  );
  const basePath = `/brands/${brand.slug}`;
  const chip = (active: boolean) =>
    `rounded-lg border px-3 py-1.5 text-xs ${active ? "border-orange bg-orange text-white" : "border-stone-200 bg-white text-stone-600 hover:border-orange/30"}`;

  return (
    <>
      <Navbar />
      <main className="min-h-screen pb-20 pt-[110px]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <h1 className="mb-1 text-2xl font-black text-stone-800 sm:text-3xl">{brand.name}</h1>
          <p className="mb-4 text-sm text-stone-400">{toPersianDigits(brand.active_listings_count)} آگهی فعال</p>
          {brand.description && <p className="mb-6 max-w-3xl text-sm leading-relaxed text-stone-500">{brand.description}</p>}

          {brand.models.length > 0 && (
            <div className="mb-8 flex flex-wrap gap-2">
              <Link href={basePath} className={chip(!modelId)}>همه مدل‌ها</Link>
              {brand.models.map((item) => (
                <Link key={item.id} href={`${basePath}?model=${item.id}`} className={chip(modelId === item.id)}>
                  {item.name}
                </Link>
              ))}
            </div>
          )}

          {results.data.length === 0 ? (
            <p className="text-sm text-stone-400">آگهی‌ای برای این برند یافت نشد.</p>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {results.data.map((listing) => (
                <RelatedListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          )}

          <Pagination meta={results.meta} basePath={modelId ? `${basePath}?model=${modelId}` : basePath} />
        </div>
      </main>
      <Footer />
    </>
  );
}
