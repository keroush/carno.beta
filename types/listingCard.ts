/** `ListingCard` object from the API doc — shared by landing, search and related listings. */
export interface ListingCardData {
  id: number;
  slug: string | null;
  title: string;
  year: number;
  /** Null when `sale_type` is "negotiable". */
  price: number | null;
  sale_type: string;
  sale_type_label: string;
  is_exchange: boolean;
  usage_type: string;
  usage_type_label: string;
  tier: "economic" | "luxury" | null;
  tier_label: string | null;
  is_sold: boolean;
  status: string;
  status_label: string;
  mileage: number | null;
  gearbox: string | null;
  fuel_type: string | null;
  city: string;
  cover_image: string | null;
  views_count: number;
  is_saved: boolean;
  created_at: string;
}
