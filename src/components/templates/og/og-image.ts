import type { Font } from "takumi-js";

import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "takumi-js/response";

import { LATEST_VERSION } from "@/lib/constants";

import { defaultOg } from "./default-og";

type OgImageInput = {
  title: string;
  description: string;
};

const beVietnamProData = await readFile(
  path.resolve(process.cwd(), "src/assets/fonts/be-vietnam-pro.ttf"),
);

const jetBrainsMonoData = await readFile(
  path.resolve(process.cwd(), "src/assets/fonts/jetbrains-mono.ttf"),
);

const fonts: Font[] = [
  {
    name: "Be Vietnam Pro",
    data: beVietnamProData.buffer,
    weight: 400,
    style: "normal",
  },
  {
    name: "Be Vietnam Pro",
    data: beVietnamProData.buffer,
    weight: 700,
    style: "normal",
  },
  {
    name: "JetBrains Mono",
    data: jetBrainsMonoData.buffer,
    weight: 700,
    style: "normal",
  },
];

export function createOgImage({ title, description }: OgImageInput) {
  return new ImageResponse(defaultOg({ title, description, version: LATEST_VERSION }), {
    width: 1200,
    height: 630,
    format: "png",
    fonts,
  });
}
