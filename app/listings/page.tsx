import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FilterSidebar } from "@/components/search/FilterSidebar";
import { RelatedListingCard } from "@/components/listing-detail/RelatedListingCard";
import { Pagination } from "@/components/dashboard/Pagination";
import {
  getSearchFilters,
  getSearchListings,
} from "@/lib/searchApi";
import { normalizeSearchFiltersResponse } from "@/lib/normalizeSearchFilters";
import { toPersianDigits } from "@/lib/persianNumber";
import { SESSION_COOKIE_NAME } from "@/lib/sessionCookie";
import type {
  SearchListingsQuery,
  SearchUsageType,
  SortOptionValue,
} from "@/types/search";

export const metadata: Metadata = {
  title: "جستجوی آگهی — کارنو",
};

interface ListingsPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function toArray(value: string | string[] | undefined): string[] {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}

function toIntArray(value: string | string[] | undefined): number[] {
  return toArray(value)
    .map(Number)
    .filter((n) => Number.isFinite(n));
}

function toInt(value: string | string[] | undefined): number | undefined {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw) return undefined;
  const parsed = Number(raw);
  return Number.isFinite(parsed) ? parsed : undefined;
}

export default async function ListingsPage({
  searchParams,
}: ListingsPageProps) {
  const params = await searchParams;
  const q = typeof params.q === "string" ? params.q.trim() : "";
  const page = toInt(params.page) ?? 1;

  const tier = params.tier === "economic" || params.tier === "luxury" ? params.tier : undefined;

  const query: SearchListingsQuery = {
    q: q.length >= 2 ? q : undefined,
    tier,
    brands: toIntArray(params["brands[]"]),
    models: toIntArray(params["models[]"]),
    province_id: toInt(params.province_id),
    city_id: toInt(params.city_id),
    usage_type: toArray(params["usage_type[]"]) as SearchUsageType[],
    price_min: toInt(params.price_min),
    price_max: toInt(params.price_max),
    year_min: toInt(params.year_min),
    year_max: toInt(params.year_max),
    mileage_max: toInt(params.mileage_max),
    colors: toIntArray(params["colors[]"]),
    fuel_types: toIntArray(params["fuel_types[]"]),
    body_types: toIntArray(params["body_types[]"]),
    sort:
      typeof params.sort === "string"
        ? (params.sort as SortOptionValue)
        : undefined,
    page,
  };

  const rawFilters = await getSearchFilters();
  const filters = normalizeSearchFiltersResponse(rawFilters);

  // Optional — populates is_saved correctly for a logged-in visitor; the
  // endpoints work fine as guests too (is_saved just comes back false).
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  const results = await getSearchListings(query, token);

  // Page links must carry every active filter, not just the keyword.
  const keep = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (key !== "page") toArray(value).forEach((item) => keep.append(key, item));
  });
  const basePath = `/listings${keep.size > 0 ? `?${keep.toString()}` : ""}`;
  const heading = q
    ? `نتایج جستجو برای «${q}»`
    : tier
      ? `آگهی‌های ${tier === "luxury" ? "لوکس" : "اقتصادی"}`
      : "همه آگهی‌ها";

  return (
    <>
      <Navbar />
      <main className="min-h-screen pb-20 pt-[166px] lg:pt-[110px]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-8">
            <h1 className="mb-1 text-2xl font-black text-stone-800 sm:text-3xl">
              {heading}
            </h1>
            <p className="text-sm text-stone-400">
              {toPersianDigits(results.meta.total)} آگهی یافت شد
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_1fr]">
            <FilterSidebar key={basePath} filters={filters} initialQuery={query} />

            <div>
              {results.data.length === 0 ? (
                <div className="shadow-card rounded-[24px] border border-dashed border-stone-200 bg-white/60 p-10 text-center text-sm text-stone-400">
                  آگهی‌ای مطابق با این جستجو یافت نشد.
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {results.data.map((listing) => (
                    <RelatedListingCard key={listing.id} listing={listing} />
                  ))}
                </div>
              )}

              <Pagination
                meta={{
                  current_page: results.meta.current_page,
                  last_page: results.meta.last_page,
                }}
                basePath={basePath}
              />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
