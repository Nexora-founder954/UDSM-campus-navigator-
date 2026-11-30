export type CampusPlace = {
  id: string; name: string; category: string; description?: string | null;
  latitude: number; longitude: number; image_url?: string | null;
  address?: string | null; is_published?: boolean; verification_status?: "verified" | "mapped_unverified" | "needs_review";
  source?: string | null; opening_hours?: string | null;
};
export type RouteSummary = { distance: number; duration: number; steps: string[]; source: string };
