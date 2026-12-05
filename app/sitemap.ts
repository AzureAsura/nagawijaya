import type { MetadataRoute } from "next";
import { CAR_KEYS, CAR_SLUGS, PRICE_LIST_SLUG, SITE_URL } from "@/constant";
import { BLOG } from "@/dictionaries/blog";

const LAST_MODIFIED = "2026-12-05";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = {
    en: `${SITE_URL}/en`,
    id: `${SITE_URL}/id`,
    "x-default": `${SITE_URL}/en`,
  };
  const home = (["id", "en"] as const).map((lang) => ({
    url: `${SITE_URL}/${lang}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly" as const,
    priority: 1,
    alternates: { languages },
  }));
  const cars = CAR_KEYS.flatMap((key) =>
    (["id", "en"] as const).map((lang) => ({
      url: `${SITE_URL}/${lang}/${CAR_SLUGS[key][lang]}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: {
        languages: {
          en: `${SITE_URL}/en/${CAR_SLUGS[key].en}`,
          id: `${SITE_URL}/id/${CAR_SLUGS[key].id}`,
          "x-default": `${SITE_URL}/en/${CAR_SLUGS[key].en}`,
        },
      },
    })),
  );
  const prices = (["id", "en"] as const).map((lang) => ({
    url: `${SITE_URL}/${lang}/${PRICE_LIST_SLUG[lang]}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority: 0.9,
    alternates: {
      languages: {
        en: `${SITE_URL}/en/${PRICE_LIST_SLUG.en}`,
        id: `${SITE_URL}/id/${PRICE_LIST_SLUG.id}`,
        "x-default": `${SITE_URL}/en/${PRICE_LIST_SLUG.en}`,
      },
    },
  }));
  const blogIndex = (["id", "en"] as const).map((lang) => ({
    url: `${SITE_URL}/${lang}/blog`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly" as const,
    priority: 0.7,
    alternates: {
      languages: {
        en: `${SITE_URL}/en/blog`,
        id: `${SITE_URL}/id/blog`,
        "x-default": `${SITE_URL}/en/blog`,
      },
    },
  }));
  const posts = (["id", "en"] as const).flatMap((lang) =>
    BLOG[lang].posts.map((p) => {
      const slug = (l: "en" | "id") =>
        BLOG[l].posts.find((x) => x.key === p.key)!.slug;
      return {
        url: `${SITE_URL}/${lang}/blog/${p.slug}`,
        lastModified: p.date,
        changeFrequency: "monthly" as const,
        priority: 0.6,
        alternates: {
          languages: {
            en: `${SITE_URL}/en/blog/${slug("en")}`,
            id: `${SITE_URL}/id/blog/${slug("id")}`,
            "x-default": `${SITE_URL}/en/blog/${slug("en")}`,
          },
        },
      };
    }),
  );
  return [...home, ...prices, ...cars, ...blogIndex, ...posts];
}
