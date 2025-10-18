import React, { FC, useEffect, useMemo, useState } from "react";
import StayCard from "components/StayCard/StayCard";
import { StayDataType } from "data/types";
import Pagination from "shared/Pagination/Pagination";
import TabFilters from "./TabFilters";
import Heading2 from "components/Heading/Heading2";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "features/store";
import { apiClient } from "api/client";
import converSelectedDateToString from "utils/converSelectedDateToString";
import { clearResults, setPage as setPageInStore, setResults } from "features/searchResultsSlice";

export interface SectionGridFilterCardProps {
  className?: string;
  data?: StayDataType[];
}

const SectionGridFilterCard: FC<SectionGridFilterCardProps> = ({
  className = "",
  data,
}) => {
  const booking = useSelector((s: RootState) => s.booking);
  const cached = useSelector((s: RootState) => (s as any).searchResults?.current);
  const dispatch = useDispatch();
  const [items, setItems] = useState<StayDataType[]>(data || []);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const pageSize = 20; // show 20 per page and test pagination

  const childrenAges = useMemo(() => {
    const n = booking.guests.guestChildren || 0;
    return n > 0 ? new Array(n).fill(7) : [];
  }, [booking.guests.guestChildren]);

  // On mount, hydrate from cache to avoid empty list on back navigation
  useEffect(() => {
    if (cached) {
      setItems(cached.items || []);
      setTotal(cached.total || 0);
      setPage(cached.page || 1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const locId = booking.locationId;
    const start = booking.dateRange.startDate?.format("YYYY-MM-DD");
    const end = booking.dateRange.endDate?.format("YYYY-MM-DD");
    const adults = booking.guests.guestAdults || 2;
    if (!locId || !start || !end) {
      return;
    }
    // Build a stable key for caching
    const childrenKey = childrenAges.join("-");
    const key = `${locId}|${start}|${end}|${adults}|${childrenKey}`;

    // If cached results match current key, reuse them and avoid fetch
    if (cached && cached.key === key) {
      setItems(cached.items || []);
      setTotal(cached.total || 0);
      setPage(cached.page || 1);
      return;
    }
    // Otherwise, clear cache and fetch from page 1
    dispatch(clearResults());
    setPage(1);
    setLoading(true);
    setError(null);
    const params: any = {
        location_id: locId,
        check_in: start,
        check_out: end,
        adults,
        // only include children when present
        ...(childrenAges.length > 0 ? { children: childrenAges } : {}),
        page: 1,
        page_size: pageSize,
      };
    apiClient
      .searchHotels(params)
      .then((res) => {
        setTotal(res.total || 0);
        const placeholder = "https://via.placeholder.com/600x400?text=Hotel";
        const mapped = res.items.map((h) => ({
          id: h.id,
          title: h.name,
          href: `/listing-stay-detail/${h.id}`,
          galleryImgs: h.thumbnail ? [h.thumbnail] : [placeholder],
          listingCategory: { name: "Hotel", href: "#" } as any,
          address: h.location.address || [h.location.city, h.location.country].filter(Boolean).join(", "),
          bedrooms: 1,
          like: false,
          saleOff: "",
          isAds: false,
          price: h.price?.perNight ? `${h.price.currency || ""} ${h.price.perNight}` : "",
          reviewStart: h.rating || 0,
          reviewCount: 0,
        })) as any as StayDataType[];
        setItems(mapped as any);
        dispatch(setResults({ key, page: 1, pageSize, total: res.total || 0, items: mapped as any }));
      })
      .catch((e) => setError(String(e)))
      .finally(() => setLoading(false));
  }, [booking.locationId, booking.dateRange.startDate, booking.dateRange.endDate, booking.guests.guestAdults, childrenAges]);

  // Handle page changes (fetch specific page)
  const handlePageChange = (newPage: number) => {
    const locId = booking.locationId;
    const start = booking.dateRange.startDate?.format("YYYY-MM-DD");
    const end = booking.dateRange.endDate?.format("YYYY-MM-DD");
    const adults = booking.guests.guestAdults || 2;
    if (!locId || !start || !end) return;
    const childrenKey = childrenAges.join("-");
    const key = `${locId}|${start}|${end}|${adults}|${childrenKey}`;
    setPage(newPage);
    dispatch(setPageInStore(newPage));
    setLoading(true);
    setError(null);
    apiClient
      .searchHotels({
        location_id: locId,
        check_in: start,
        check_out: end,
        adults,
        ...(childrenAges.length > 0 ? { children: childrenAges } : {}),
        page: newPage,
        page_size: pageSize,
      } as any)
      .then((res) => {
        setTotal(res.total || 0);
        const placeholder = "https://via.placeholder.com/600x400?text=Hotel";
        const mapped = res.items.map((h) => ({
          id: h.id,
          title: h.name,
          href: `/listing-stay-detail/${h.id}`,
          galleryImgs: h.thumbnail ? [h.thumbnail] : [placeholder],
          listingCategory: { name: "Hotel", href: "#" } as any,
          address: h.location.address || [h.location.city, h.location.country].filter(Boolean).join(", "),
          bedrooms: 1,
          like: false,
          saleOff: "",
          isAds: false,
          price: h.price?.perNight ? `${h.price.currency || ""} ${h.price.perNight}` : "",
          reviewStart: h.rating || 0,
          reviewCount: 0,
        })) as any as StayDataType[];
        setItems(mapped as any);
        dispatch(setResults({ key, page: newPage, pageSize, total: res.total || 0, items: mapped as any }));
      })
      .catch((e) => setError(String(e)))
      .finally(() => setLoading(false));
  };
  return (
    <div
      className={`nc-SectionGridFilterCard ${className}`}
      data-nc-id="SectionGridFilterCard"
    >
      <Heading2
        heading={`Stays in ${booking.location || "your destination"}`}
        subHeading={
          <span className="block text-neutral-500 dark:text-neutral-400 mt-3">
            {total} stays
            <span className="mx-2">·</span>
            {converSelectedDateToString(booking.dateRange as any)}
            <span className="mx-2">·</span>
            {(booking.guests.guestAdults || 0) + (booking.guests.guestChildren || 0)} Guests
          </span>
        }
      />

      <div className="mb-8 lg:mb-11">
        <TabFilters />
      </div>
      {loading && (
        <div className="flex justify-center my-4">
          <div className="animate-spin h-8 w-8 border-2 border-neutral-300 border-t-blue-500 rounded-full" />
        </div>
      )}
      {error && (
        <div className="mb-4 text-sm text-red-600">{error}</div>
      )}
      <div className="grid grid-cols-1 gap-6 md:gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {(items || []).map((stay) => (
          <StayCard key={stay.id} data={stay} />
        ))}
      </div>
      {!loading && !error && (items || []).length === 0 && (
        <div className="py-10 text-center text-neutral-500">No results found for the selected criteria.</div>
      )}
      <div className="flex mt-16 justify-center items-center">
        <Pagination page={page} pageSize={pageSize} total={total} onChange={handlePageChange} />
      </div>
    </div>
  );
};

export default SectionGridFilterCard;

