import type { CarListing, MarketStat } from "@/types/listing";

/**
 * Stand-ins for calls to Karno's internal listings service.
 * The artificial delay mirrors real network latency so the
 * Suspense boundaries around these calls have something to show for themselves.
 */
function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getMarketStats(): Promise<MarketStat[]> {
  await delay(400);
  return [
    { id: "active", value: "۱۲,۴۵۰", label: "خودروی فعال", tone: "orange" },
    { id: "monthly", value: "۸,۹۲۰", label: "معامله این ماه", tone: "sky" },
    { id: "rating", value: "۴.۹", label: "رضایت کاربران", tone: "neutral" },
    { id: "support", value: "۲۴h", label: "پشتیبانی", tone: "peach" },
  ];
}

export async function getFeaturedListing(): Promise<CarListing> {
  await delay(500);
  return {
    id: "santafe-2024",
    title: "هیوندای سانتافه ۲۰۲۴",
    usageType: "zero",
    year: "۱۴۰۳",
    city: "تهران",
    transmission: "اتوماتیک",
    views: "۲,۴۱۰",
    price: "۲.۸۵۰ میلیون تومان",
    postedAt: "امروز",
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800&h=600&fit=crop",
    imageAlt: "هیوندای سانتافه",
  };
}

export async function getSecondaryListings(): Promise<CarListing[]> {
  await delay(450);
  return [
    {
      id: "bmw-330i",
      title: "ب‌ام‌و سری ۳ — ۳۳۰i",
      usageType: "used",
      mileage: 28000,
      year: "۱۴۰۲",
      city: "تهران",
      transmission: "اتوماتیک",
      views: "۱,۸۵۰",
      price: "۱.۹۵۰ میلیون",
      priceLabel: "قیمت نهایی",
      postedAt: "۱ روز پیش",
      image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&h=400&fit=crop",
      imageAlt: "ب‌ام‌و سری ۳",
    },
    {
      id: "porsche-cayman",
      title: "پورشه کیمن S",
      usageType: "used",
      mileage: 15000,
      year: "۱۴۰۱",
      city: "تهران",
      transmission: "اتوماتیک",
      views: "۹۲۰",
      price: "۱۲.۵۰۰ میلیون",
      postedAt: "۲ روز پیش",
      image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=300&fit=crop",
      imageAlt: "پورشه کیمن",
    },
  ];
}
