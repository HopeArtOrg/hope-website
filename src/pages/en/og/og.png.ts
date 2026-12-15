import type { APIRoute } from "astro";

import { createOgImage } from "@/components/templates/og/og-image";
import en from "@/i18n/en.json";

export const GET: APIRoute = () => {
  return createOgImage({
    title: en.site.title,
    description: en.site.description,
  });
};
