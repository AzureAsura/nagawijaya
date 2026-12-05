import type { MetadataRoute } from "next";
import { BRAND } from "@/constant";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${BRAND} Car Rental Bali`,
    short_name: BRAND,
    description: "Bali car rental, self drive or with driver.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#b4532a",
    icons: [
      { src: "/icon.png", sizes: "192x192", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
