import type { APIRoute } from "astro";

import { getCollection } from "astro:content";

import { createOgImage } from "@/components/templates/og/og-image";

export async function getStaticPaths() {
  const blogEntries = await getCollection("enBlog");

  return blogEntries.map((entry) => ({
    params: { id: entry.id },
    props: { entry },
  }));
}

export const GET: APIRoute = ({ props }) => {
  const { entry } = props;

  return createOgImage({
    title: entry.data.title,
    description: entry.data.description,
  });
};
