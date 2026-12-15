<script lang="ts" module>
  import type { Locale } from "@/i18n/ui";

  export type AboutImageProps = {
    lang: Locale;
    containerRef?: HTMLElement | null;
  };
</script>

<script lang="ts">
  import { useTranslations } from "@/i18n/utils";

  import screenshot1 from "./assets/screenshot-1.png?enhanced&w=240;280;384;560;768&format=avif;webp;jpg";
  import screenshot2 from "./assets/screenshot-2.png?enhanced&w=240;280;384;560;768&format=avif;webp;jpg";
  import screenshot3 from "./assets/screenshot-3.png?enhanced&w=240;280;384;560;768&format=avif;webp;jpg";

  let { lang = "vn", containerRef = $bindable(null) }: AboutImageProps = $props();

  const t = useTranslations(lang);
  const screenshotAlt1 = $derived(t("about.screenshotAlt1"));
  const screenshotAlt2 = $derived(t("about.screenshotAlt2"));
  const screenshotAlt3 = $derived(t("about.screenshotAlt3"));

  let positions = $state([0, 1, 2]);

  function cycleCards() {
    positions = positions.map((pos) => (pos + 1) % 3);
  }
</script>

<button
  bind:this={containerRef}
  type="button"
  onclick={cycleCards}
  class=":uno: mx-auto text-left max-w-[240px] w-full cursor-pointer relative group rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background lg:max-w-sm sm:max-w-[280px]"
  aria-label={t("about.cycleScreenshots")}
>
  <enhanced:img
    sizes="(min-width: 1024px) 384px, (min-width: 640px) 280px, 240px"
    src={screenshot1}
    alt=""
    loading="lazy"
    decoding="async"
    class=":uno: opacity-0 h-auto w-full pointer-events-none select-none"
  />

  <div
    class={positions[0] === 0
      ? ":uno: will-change-transform border border-border/40 rounded-xl bg-card h-auto w-full pointer-events-none shadow-lg origin-bottom transition-transform duration-500 ease-out bottom-0 left-0 absolute z-10 overflow-hidden -rotate-6 group-hover:-translate-x-14 group-hover:-rotate-18"
      : positions[0] === 1
        ? ":uno: will-change-transform border border-border/40 rounded-xl bg-card h-auto w-full pointer-events-none shadow-2xl origin-bottom transition-transform duration-500 ease-out bottom-0 left-0 absolute z-20 overflow-hidden group-hover:-translate-y-6"
        : ":uno: will-change-transform border border-border/40 rounded-xl bg-card h-auto w-full pointer-events-none shadow-lg origin-bottom rotate-6 transition-transform duration-500 ease-out bottom-0 left-0 absolute z-10 overflow-hidden group-hover:translate-x-14 group-hover:rotate-18"}
  >
    <enhanced:img
      sizes="(min-width: 1024px) 384px, (min-width: 640px) 280px, 240px"
      src={screenshot1}
      alt={screenshotAlt1}
      loading="eager"
      fetchpriority="high"
      decoding="async"
      class=":uno: h-auto w-full block"
    />
    <div
      class=":uno: rounded-xl pointer-events-none ring-1 ring-foreground/5 ring-inset inset-0 absolute"
    ></div>
  </div>

  <div
    class={positions[1] === 0
      ? ":uno: will-change-transform border border-border/40 rounded-xl bg-card h-auto w-full pointer-events-none shadow-lg origin-bottom transition-transform duration-500 ease-out bottom-0 left-0 absolute z-10 overflow-hidden -rotate-6 group-hover:-translate-x-14 group-hover:-rotate-18"
      : positions[1] === 1
        ? ":uno: will-change-transform border border-border/40 rounded-xl bg-card h-auto w-full pointer-events-none shadow-2xl origin-bottom transition-transform duration-500 ease-out bottom-0 left-0 absolute z-20 overflow-hidden group-hover:-translate-y-6"
        : ":uno: will-change-transform border border-border/40 rounded-xl bg-card h-auto w-full pointer-events-none shadow-lg origin-bottom rotate-6 transition-transform duration-500 ease-out bottom-0 left-0 absolute z-10 overflow-hidden group-hover:translate-x-14 group-hover:rotate-18"}
  >
    <enhanced:img
      sizes="(min-width: 1024px) 384px, (min-width: 640px) 280px, 240px"
      src={screenshot2}
      alt={screenshotAlt2}
      loading="lazy"
      decoding="async"
      class=":uno: h-auto w-full block"
    />
    <div
      class=":uno: rounded-xl pointer-events-none ring-1 ring-foreground/5 ring-inset inset-0 absolute"
    ></div>
  </div>

  <div
    class={positions[2] === 0
      ? ":uno: will-change-transform border border-border/40 rounded-xl bg-card h-auto w-full pointer-events-none shadow-lg origin-bottom transition-transform duration-500 ease-out bottom-0 left-0 absolute z-10 overflow-hidden -rotate-6 group-hover:-translate-x-14 group-hover:-rotate-18"
      : positions[2] === 1
        ? ":uno: will-change-transform border border-border/40 rounded-xl bg-card h-auto w-full pointer-events-none shadow-2xl origin-bottom transition-transform duration-500 ease-out bottom-0 left-0 absolute z-20 overflow-hidden group-hover:-translate-y-6"
        : ":uno: will-change-transform border border-border/40 rounded-xl bg-card h-auto w-full pointer-events-none shadow-lg origin-bottom rotate-6 transition-transform duration-500 ease-out bottom-0 left-0 absolute z-10 overflow-hidden group-hover:translate-x-14 group-hover:rotate-18"}
  >
    <enhanced:img
      sizes="(min-width: 1024px) 384px, (min-width: 640px) 280px, 240px"
      src={screenshot3}
      alt={screenshotAlt3}
      loading="lazy"
      decoding="async"
      class=":uno: h-auto w-full block"
    />
    <div
      class=":uno: rounded-xl pointer-events-none ring-1 ring-foreground/5 ring-inset inset-0 absolute"
    ></div>
  </div>

  <div
    class=":uno: rounded-full bg-primary/5 opacity-0 h-full w-full transition-opacity duration-500 absolute blur-3xl group-hover:opacity-100 -inset-8 -z-10"
  ></div>
</button>
