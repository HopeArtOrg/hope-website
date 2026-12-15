import type { Picture } from "@sveltejs/enhanced-img";

import sample1 from "./assets/sample-1.jpg?enhanced&w=320;448;640;896&format=avif;webp;jpg";
import sample2 from "./assets/sample-2.png?enhanced&w=320;448;640;896&format=avif;webp;jpg";
import sample3 from "./assets/sample-3.png?enhanced&w=320;448;640;896&format=avif;webp;jpg";
import sample4 from "./assets/sample-4.png?enhanced&w=320;448;640;896&format=avif;webp;jpg";
import sample5 from "./assets/sample-5.png?enhanced&w=320;448;640;896&format=avif;webp;jpg";
import sample6 from "./assets/sample-6.jpg?enhanced&w=320;448;640;896&format=avif;webp;jpg";

export const DEMO_IMAGES: ReadonlyArray<{ src: Picture; alt: string }> = [
  { src: sample1, alt: "demo.imageAlt1" },
  { src: sample2, alt: "demo.imageAlt2" },
  { src: sample3, alt: "demo.imageAlt3" },
  { src: sample4, alt: "demo.imageAlt4" },
  { src: sample5, alt: "demo.imageAlt5" },
  { src: sample6, alt: "demo.imageAlt6" },
];
