import BgGlassmorphism from "components/BgGlassmorphism/BgGlassmorphism";
import StaySearchForm from "components/HeroSearchForm2/StaySearchForm";
import React, { FC } from "react";
import SectionGridFilterCard from "./SectionGridFilterCard";
import { Helmet } from "react-helmet";

export interface ListingStayPageProps {
  className?: string;
}

const ListingStayPage: FC<ListingStayPageProps> = ({ className = "" }) => {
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
