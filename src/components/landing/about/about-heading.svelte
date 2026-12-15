<script lang="ts" module>
  import type { Locale } from "@/i18n/ui";

  export type AboutHeadingProps = {
    lang: Locale;
    headingContainerRef?: HTMLDivElement | null;
    headingJpLayerRef?: HTMLSpanElement | null;
  };
</script>

<script lang="ts">
  import { StarIcon } from "@/components/icons";
  import { useTranslations } from "@/i18n/utils";

  import { tiltCornerStar } from "./animations";

  let {
    lang = "vn",
    headingContainerRef = $bindable(null),
    headingJpLayerRef = $bindable(null),
  }: AboutHeadingProps = $props();

  const t = useTranslations(lang);
  const heading = $derived(t("about.heading"));

  let cornerStarEl = $state<HTMLButtonElement | null>(null);
</script>

<div class=":uno: relative">
  <div bind:this={headingContainerRef} class=":uno: cursor-crosshair relative">
    <h2
      class=":uno: text-2xl text-foreground tracking-tight font-bold font-mono lg:text-5xl md:text-4xl sm:text-3xl"
    >
      {heading}
    </h2>
    <span
      bind:this={headingJpLayerRef}
      aria-hidden="true"
      class=":uno: text-2xl text-background tracking-tight font-bold font-notojp bg-foreground flex pointer-events-none items-center justify-center absolute z-10 lg:text-5xl md:text-4xl sm:text-3xl lg:pl-16 -inset-16 lg:justify-start"
    >
      Hopeとは？
    </span>
  </div>
  <button
    bind:this={cornerStarEl}
    type="button"
    class=":uno: text-muted-foreground inline-flex items-center justify-center rounded-sm cursor-pointer rotate-15 transition-colors duration-200 absolute z-20 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background -right-8 -top-4 md:-right-12 md:-top-8 sm:-right-10 sm:-top-6"
    onclick={() => cornerStarEl && tiltCornerStar(cornerStarEl)}
    aria-label={t("about.starButton")}
  >
    <StarIcon class=":uno: size-10 md:size-14 sm:size-12" aria-hidden="true" />
  </button>
</div>
