import "server-only";
import { cache } from "react";
import { ApiError, parseJsonResponse } from "@/lib/apiError";
import { getSessionToken } from "@/lib/requireSession";
import type { BodyTypeSummary, BrandDetail, BrandSummary, ContactInfo, SuggestedTab } from "@/types/landing";
import type { ListingCardData } from "@/types/listingCard";

const API_BASE_URL = process.env.API_BASE_URL ?? "https://auto-gallery.amlakemoon.com/api";

/** Personalised requests (with a token, for `is_saved`) are never cached. */
async function get<T>(path: string, { token, revalidate = 3600 }: { token?: string | null; revalidate?: number } = {}): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    headers: { Accept: "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    ...(token ? { cache: "no-store" as const } : { next: { revalidate } }),
  });
  const payload = await parseJsonResponse(res);
  if (!res.ok) throw new ApiError(res.status, payload);
  return payload as T;
}

/** Page sections degrade to empty rather than taking the whole page down. */
async function listOrEmpty<T>(request: Promise<{ data?: T[] }>): Promise<T[]> {
  try {
    const { data } = await request;
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

async function listingCards(path: string): Promise<ListingCardData[]> {
  const token = await getSessionToken();
  return listOrEmpty<ListingCardData>(get(path, { token, revalidate: 60 }));
}

export function getLatestListings(limit = 12) {
  return listingCards(`/landing/listings/latest?limit=${limit}`);
}

export function getSuggestedListings(tab: SuggestedTab, limit = 12) {
  return listingCards(`/landing/listings/suggested?tab=${tab}&limit=${limit}`);
}

export function getBodyTypes() {
  return listOrEmpty<BodyTypeSummary>(get("/landing/body-types"));
}

export async function getPopularBrands(): Promise<{ brands: BrandSummary[]; total: number | null }> {
  try {
    const res = await get<{ data: BrandSummary[]; meta?: { total_brands_count?: number } }>("/landing/brands/popular");
    return { brands: res.data ?? [], total: res.meta?.total_brands_count ?? null };
  } catch {
    return { brands: [], total: null };
  }
}

export function getAllBrands() {
  return listOrEmpty<BrandSummary>(get("/brands"));
}

/** Throws ApiError (404 for an unknown brand). */
export const getBrand = cache(async (slug: string): Promise<BrandDetail> => {
  const { brand } = await get<{ brand: BrandDetail }>(`/brands/${encodeURIComponent(slug)}`);
  return brand;
});

export const getContactInfo = cache(async (): Promise<ContactInfo | null> => {
  try {
    return await get<ContactInfo>("/contact");
  } catch {
    return null;
  }
});
