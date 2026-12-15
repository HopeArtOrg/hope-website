import type { APIRoute } from "astro";

import { createOgImage } from "@/components/templates/og/og-image";
import vn from "@/i18n/vn.json";

export const GET: APIRoute = () => {
  return createOgImage({
    title: vn.site.title,
    description: vn.site.description,
  });
};
