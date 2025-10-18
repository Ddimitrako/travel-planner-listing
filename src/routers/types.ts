import { ComponentType } from "react";

export interface LocationStates {
  "/"?: {};
  "/listing-flights"?: {};
  "/listing-stay"?: {};
  "/listing-stay-map"?: {};
  "/listing-stay-detail/:hotelId"?: {};
}

export type PathName = keyof LocationStates;

export interface Page {
  path: PathName;
  exact?: boolean;
  component: ComponentType<Object>;
}
