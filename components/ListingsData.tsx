import { getLatestListings } from "@/lib/landingApi";
import { ListingsCarousel } from "@/components/ListingsCarousel";

export async function ListingsData() {
  const listings = await getLatestListings(12);
  return <ListingsCarousel listings={listings} showAllHref="/listings" />;
}
