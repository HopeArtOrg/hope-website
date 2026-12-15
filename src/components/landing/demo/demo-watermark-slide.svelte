<script lang="ts" module>
  import type { Locale } from "@/i18n/ui";

  export type DemoWatermarkSlideProps = {
    lang: Locale;
  };
</script>

<script lang="ts">
  import { useTranslations } from "@/i18n/utils";

  import DemoWatermarkVisuals from "./demo-watermark-visuals.svelte";

  const { lang = "vn" }: DemoWatermarkSlideProps = $props();
  const t = useTranslations(lang);
</script>

<div class=":uno: gap-8 grid w-full items-center lg:gap-16 sm:gap-12 lg:grid-cols-2">
  <div
    class=":uno: text-center flex flex-col items-center order-2 lg:text-left lg:items-start lg:order-1"
  >
    <h2
      class=":uno: text-2xl text-foreground tracking-tight font-bold font-mono lg:text-5xl md:text-4xl sm:text-3xl"
    >
      {t("demo.watermarkHeading")}
    </h2>
    <p
      class=":uno: text-sm text-muted-foreground leading-relaxed mt-3 max-w-lg md:text-lg sm:text-base md:mt-6 sm:mt-4"
    >
      {@html t("demo.watermarkDescription")}
    </p>
    <div class=":uno: mt-4 flex flex-wrap gap-3 sm:mt-6">
      <span
        class=":uno: text-xs text-muted-foreground font-medium px-3 py-1 border border-border/50 rounded-sm inline-flex gap-1.5 items-center sm:text-sm"
      >
        <span class=":uno: rounded-full bg-primary size-2 inline-block" aria-hidden="true"></span>
        {t("demo.watermarkMethodDwt")}
      </span>
      <span
        class=":uno: text-xs text-muted-foreground font-medium px-3 py-1 border border-border/50 rounded-sm inline-flex gap-1.5 items-center sm:text-sm"
      >
        <span class=":uno: rounded-full bg-primary size-2 inline-block" aria-hidden="true"></span>
        {t("demo.watermarkMethodDct")}
      </span>
      <span
        class=":uno: text-xs text-muted-foreground font-medium px-3 py-1 border border-border/50 rounded-sm inline-flex gap-1.5 items-center sm:text-sm"
      >
        <span class=":uno: rounded-full bg-primary size-2 inline-block" aria-hidden="true"></span>
        {t("demo.watermarkMethodSvd")}
      </span>
    </div>
    <p class=":uno: text-xs text-muted-foreground mt-3 sm:text-sm sm:mt-4">
      {t("demo.courtesy")}
      <a
        href="https://vgen.co/iceyDh"
        target="_blank"
        rel="noopener noreferrer"
        class=":uno: underline decoration-muted-foreground underline-offset-2 rounded-sm transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        Haruyu Sato
        <span class=":uno: sr-only">({t("a11y.opensInNewTab")})</span>
      </a>
    </p>
  </div>

  <div class=":uno: flex flex-col items-center order-1 relative lg:order-2">
    <DemoWatermarkVisuals {lang} />
  </div>
</div>
