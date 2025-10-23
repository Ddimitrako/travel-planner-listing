export interface ApiClientOptions {
  baseUrl?: string;
}

const DEFAULT_BASE_URL = process.env.REACT_APP_API_BASE_URL || "http://localhost:9000";

export class ApiClient {
  private baseUrl: string;

  constructor(opts: ApiClientOptions = {}) {
    this.baseUrl = (opts.baseUrl || DEFAULT_BASE_URL).replace(/\/$/, "");
  }

  private async get<T>(path: string, params?: Record<string, any>): Promise<T> {
    const url = new URL(this.baseUrl + path);
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        if (v === undefined || v === null) return;
        if (Array.isArray(v)) v.forEach((vv) => url.searchParams.append(k, String(vv)));
        else url.searchParams.set(k, String(v));
      });
    }
    const res = await fetch(url.toString());
    if (!res.ok) throw new Error(`GET ${url} failed: ${res.status}`);
    return res.json();
  }

  // Locations autocomplete
  async autocompleteLocations(q: string, language?: string) {
    return this.get<Array<{ id: number; name: string; type?: string; country?: string; country_code?: string }>>(
      "/api/v1/locations/autocomplete",
      { q, language }
    );
  }

  // Hotels search
  async searchHotels(params: {
    location_id: number;
    check_in: string; // YYYY-MM-DD
    check_out: string; // YYYY-MM-DD
    adults: number;
    children?: number[];
    currency?: string;
    language?: string;
    residency?: string;
    page?: number;
    page_size?: number;
    min_price?: number;
    max_price?: number;
    stars?: number[];
    amenities?: string[];
  }) {
    return this.get<{
      items: Array<{
        id: string;
        name: string;
        rating?: number;
        stars?: number;
        price: { perNight?: number; currency?: string; total?: number };
        thumbnail?: string;
        location: { city?: string; country?: string; address?: string; latitude?: number; longitude?: number };
        amenities: string[];
      }>;
      page: number;
      pageSize: number;
      total: number;
    }>("/api/v1/hotels/search", params as any);
  }

  async getHotelDetails(hotelId: string) {
    return this.get<{
      id: string;
      name: string;
      rating?: number;
      stars?: number;
      price: { perNight?: number; currency?: string; total?: number };
      thumbnail?: string;
      location: { city?: string; country?: string; address?: string; latitude?: number; longitude?: number };
      amenities: string[];
      description?: string;
      checkIn?: string;
      checkOut?: string;
      photos?: string[];
    }>(`/api/v1/hotels/${hotelId}`);
  }

  async getHotelPhotos(hotelId: string) {
    return this.get<{ hotelId: string; photos: string[] }>(`/api/v1/hotels/${hotelId}/photos`);
  }

  async getHotelOffers(params: {
    hotelId: string;
    check_in: string;
    check_out: string;
    adults: number;
    children?: number[];
    currency?: string;
    language?: string;
    residency?: string;
  }) {
    const { hotelId, ...rest } = params;
    return this.get<{
      hotelId: string;
      rooms: Array<{
        name: string;
        capacity?: number;
        amenities: string[];
        options: Array<{
          meal?: string;
          dailyPrices: number[];
          price: { perNight?: number; total?: number; currency?: string };
          refundableUntil?: string;
          paymentType?: string;
        }>;
      }>;
    }>(`/api/v1/hotels/${hotelId}/offers`, rest as any);
  }
}

export const apiClient = new ApiClient();
