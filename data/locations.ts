/*
 * data/locations.ts
 * ──────────────────────────────────────────
 * Edit this file to add, remove or update store locations.
 * Replace mapsUrl with the exact Google Maps link for each store
 * once you have the precise location.
 */

export interface StoreLocation {
  name: string;
  address: string;
  details: string;
  mapsUrl: string;
}

export const storeLocations: StoreLocation[] = [
  {
    name: "Kendwa Bazar",
    address: "Main Road, Kendwa Bazar, Dhanbad",
    details: "Ethnic wear for the whole family near the main market.",
    mapsUrl:
      "https://www.google.com/maps/search/Variety+Readymade+Kendwa+Bazar+Dhanbad",
  },
  {
    name: "India Market",
    address: "India Market, Dhanbad",
    details: "Festive collections and daily ethnic wear at great prices.",
    mapsUrl:
      "https://www.google.com/maps/search/Variety+Readymade+India+Market+Dhanbad",
  },
  {
    name: "Kendwa Road",
    address: "Kendwa Road, Dhanbad",
    details: "Salwar suits, kurtis and kids wear for all occasions.",
    mapsUrl:
      "https://www.google.com/maps/search/Variety+Readymade+Kendwa+Road+Dhanbad",
  },
  {
    name: "Govindpur",
    address: "Main Street, Govindpur, Dhanbad",
    details: "Wedding and party wear with a wide range of options.",
    mapsUrl:
      "https://www.google.com/maps/search/Variety+Readymade+Govindpur+Dhanbad",
  },
  {
    name: "Bank More",
    address: "Bank More Junction, Dhanbad",
    details: "Trusted local store for men, women and kids ethnic fashion.",
    mapsUrl:
      "https://www.google.com/maps/search/Variety+Readymade+Bank+More+Dhanbad",
  },
  {
    name: "Hirapur",
    address: "Hirapur Main Road, Dhanbad",
    details: "Affordable ethnic fashion for the whole family.",
    mapsUrl:
      "https://www.google.com/maps/search/Variety+Readymade+Hirapur+Dhanbad",
  },
];
