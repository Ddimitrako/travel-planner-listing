import React, { FC } from "react";
import BgGlassmorphism from "components/BgGlassmorphism/BgGlassmorphism";
import HeroSearchForm from "components/HeroSearchForm2/HeroSearchForm";
import SectionGridHasMap from "./SectionGridHasMap";
import { Helmet } from "react-helmet";

export interface ListingStayMapPageProps {
  className?: string;
}

const ListingStayMapPage: FC<ListingStayMapPageProps> = ({
  className = "",
}) => {
  return (
    <div
      className={`nc-ListingStayMapPage relative ${className}`}
      data-nc-id="ListingStayMapPage"
    >
      <Helmet>
        <title>Chis || Booking React Template</title>
      </Helmet>
      <BgGlassmorphism />

      {/* SEARCH ONLY */}
      <div className="container pt-10 pb-10 lg:pt-12 lg:pb-12">
        <HeroSearchForm defaultTab="Stays" />
      </div>

      {/* SECTION */}
      <div className="container pb-24 lg:pb-28 2xl:pl-10 xl:pr-0 xl:max-w-none">
        <SectionGridHasMap />
      </div>

      {/* Clean page: keep only hero and results/map */}
    </div>
  );
};

export default ListingStayMapPage;
