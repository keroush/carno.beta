export interface BrandSummary {
  id: number;
  name: string;
  slug: string;
  logo: string | null;
  listings_count: number;
}

export interface BrandDetail {
  id: number;
  name: string;
  slug: string;
  logo: string | null;
  description: string | null;
  meta_title: string | null;
  meta_description: string | null;
  active_listings_count: number;
  models: { id: number; name: string; slug: string; listings_count: number }[];
}

export interface BodyTypeSummary {
  id: number;
  name: string;
  slug: string;
  listings_count: number;
}

export interface ContactInfo {
  phone: string | null;
  tel_link: string | null;
  address: string | null;
  map_url: string | null;
}

export type SuggestedTab = "newest" | "most_viewed" | "economic" | "luxury";
