import BgGlassmorphism from "components/BgGlassmorphism/BgGlassmorphism";
import StaySearchForm from "components/HeroSearchForm2/StaySearchForm";
import React, { FC, useEffect, useRef } from "react";
import SectionGridFilterCard from "./SectionGridFilterCard";
import { Helmet } from "react-helmet";
import { useDispatch } from "react-redux";
import { setLocation, setLocationId, setDateRange, setGuests } from "features/bookingSlice";
import moment from "moment";
import { apiClient } from "api/client";

export interface ListingStayPageProps {
  className?: string;
}

const ListingStayPage: FC<ListingStayPageProps> = ({ className = "" }) => {
  const dispatch = useDispatch();
  const appliedFromParamsRef = useRef(false);

  useEffect(() => {
    if (appliedFromParamsRef.current) return;
    const sp = new URLSearchParams(window.location.search);
    const locationIdParam = sp.get("location_id");
    const locationNameParam = sp.get("location_name");
    const checkIn = sp.get("check_in");
    const checkOut = sp.get("check_out");
    const adultsParam = sp.get("adults");
    const childrenParam = sp.get("children"); // comma-separated or repeated not handled here

    if (!locationIdParam && !locationNameParam && !checkIn && !checkOut && !adultsParam && !childrenParam) {
      return;
    }

    appliedFromParamsRef.current = true;

    const setGuestsFromParams = (adultsStr: string | null, childrenStr: string | null) => {
      const adults = Math.max(1, parseInt(adultsStr || "2", 10) || 2);
      let childrenCount = 0;
      if (childrenStr && childrenStr.length > 0) {
        const ages = childrenStr.split(",").map((s) => parseInt(s.trim(), 10)).filter((n) => !isNaN(n));
        childrenCount = ages.length;
      }
      dispatch(setGuests({ guestAdults: adults, guestChildren: childrenCount, guestInfants: 0 }));
    };

    const setDatesFromParams = (ci: string | null, co: string | null) => {
      if (ci && co) {
        dispatch(setDateRange({ startDate: moment(ci), endDate: moment(co) } as any));
      }
    };

    setGuestsFromParams(adultsParam, childrenParam);
    setDatesFromParams(checkIn, checkOut);

    const applyWithId = (id: number, name?: string | null) => {
      if (name) dispatch(setLocation(name));
      dispatch(setLocationId(id));
    };

    const tryResolveLocation = async () => {
      if (locationIdParam) {
        const id = parseInt(locationIdParam, 10);
        if (!isNaN(id)) applyWithId(id, locationNameParam);
        return;
      }
      if (locationNameParam) {
        try {
          const res = await apiClient.autocompleteLocations(locationNameParam);
          if (Array.isArray(res) && res.length > 0) {
            applyWithId(res[0].id, locationNameParam);
          }
        } catch (e) {
          // silent fail; user can still use the form
        }
      }
    };

    tryResolveLocation();
  }, [dispatch]);
  return (
    <div
      className={`nc-ListingStayPage relative overflow-hidden ${className}`}
      data-nc-id="ListingStayPage"
    >
      <Helmet>
        <title>Chis || Booking React Template</title>
      </Helmet>
      <BgGlassmorphism />

      <div className="container relative overflow-hidden">
        {/* SEARCH ONLY (Stays only, no Flights tab) */}
        <div className="pt-10 pb-10 lg:pt-12 lg:pb-12">
          <StaySearchForm />
        </div>

        {/* SECTION */}
        <SectionGridFilterCard className="pb-24 lg:pb-28" />

        {/* Clean page: only listing grid above */}
      </div>
    </div>
  );
};

export default ListingStayPage;
