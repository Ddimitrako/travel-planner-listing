import BgGlassmorphism from "components/BgGlassmorphism/BgGlassmorphism";
import HeroSearchForm from "components/HeroSearchForm2/HeroSearchForm";
import React, { FC } from "react";
import SectionGridFilterCard from "./SectionGridFilterCard";
import { Helmet } from "react-helmet";

export interface ListingFlightsPageProps {
  className?: string;
}

const ListingFlightsPage: FC<ListingFlightsPageProps> = ({ className = "" }) => {
  return (
    <div
      className={`nc-ListingFlightsPage relative overflow-hidden ${className}`}
      data-nc-id="ListingFlightsPage"
    >
      <Helmet>
        <title>Chis || Booking React Template</title>
      </Helmet>
      <BgGlassmorphism />

      <div className="container relative">
        {/* SEARCH ONLY */}
        <div className="pt-10 pb-10 lg:pt-12 lg:pb-12">
          <HeroSearchForm defaultTab="Flights" />
        </div>

        {/* Results only */}
        <SectionGridFilterCard className="pb-24 lg:pb-28" />
      </div>
    </div>
  );
};

export default ListingFlightsPage;
