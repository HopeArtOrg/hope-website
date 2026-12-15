<script lang="ts" module>
  import type { Locale } from "@/i18n/ui";

  export type DemoSectionProps = {
    lang: Locale;
  };
</script>

<script lang="ts">
  import Icon from "@iconify/svelte";
  import gsap from "gsap";

  import type { CarouselAPI } from "@/components/ui/carousel/context";

  import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
  import { CornerBrackets } from "@/components/ui/corner-brackets";
  import { DefinitionPanel } from "@/components/ui/definition-panel";
  import { formatMessage, useTranslations } from "@/i18n/utils";
  import { animateScrollReveal } from "@/lib/animation-utils";
  import { prefersReducedMotion } from "@/lib/utils";

  import DemoAdversarialSlide from "./demo-adversarial-slide.svelte";
  import DemoWatermarkSlide from "./demo-watermark-slide.svelte";

  const { lang = "vn" }: DemoSectionProps = $props();
  const t = useTranslations(lang);

  const slideOneLabel = $derived(
    formatMessage(t("demo.slideLabel"), {
      current: "1",
      total: "2",
      title: t("demo.slideAdversarial"),
    }),
  );

  const slideTwoLabel = $derived(
    formatMessage(t("demo.slideLabel"), {
      current: "2",
      total: "2",
      title: t("demo.slideWatermark"),
    }),
  );

  let sectionEl = $state<HTMLElement | null>(null);
  let definitionRef = $state<HTMLDivElement | null>(null);
  let carouselWrapper = $state<HTMLDivElement | null>(null);
  let carouselApi = $state<CarouselAPI | undefined>(undefined);

  function setCarouselApi(api: CarouselAPI | undefined) {
    carouselApi = api;
  }

  $effect(() => {
    if (!sectionEl || !carouselWrapper) return;

    if (prefersReducedMotion()) {
      gsap.set(carouselWrapper, { autoAlpha: 1 });

      if (definitionRef) gsap.set(definitionRef, { autoAlpha: 1 });

      return;
    }

    return animateScrollReveal({
      trigger: sectionEl,
      elements: [carouselWrapper],
      definitionEl: definitionRef ?? undefined,
    });
  });
</script>

<section
  bind:this={sectionEl}
  id="demo"
  class=":uno: mx-auto px-4 py-12 flex max-w-screen-xl items-center justify-center relative min-h-dvh lg:py-24 sm:px-6 sm:py-16"
>
  <CornerBrackets corners={["tr", "bl"]} />

  <DefinitionPanel bind:ref={definitionRef} position="right" class=":uno: font-primary text-right">
    <span class=":uno: text-sm">
      <span class=":uno: text-base font-semibold">l'espoir</span>
      <Icon icon="lucide:star" class=":uno: size-3.5 inline" aria-hidden="true" />
      <br />
      <span class=":uno: text-xs font-mono">/l.ɛs.pwaʁ/</span>
      <br />
      <span class=":uno: italic">nom masculin</span>
    </span>
    <div class=":uno: ml-auto bg-muted-foreground/30 h-px w-8"></div>
    <span class=":uno: text-sm leading-relaxed italic">
      Sentiment de confiance en
      <br />
      l'avenir, qui porte a attendre
      <br />
      avec confiance la realisation
      <br />
      de ce que l'on desire.
    </span>
  </DefinitionPanel>

  <div bind:this={carouselWrapper} class=":uno: w-full invisible">
    <Carousel
      opts={{ loop: true, align: "center" }}
      setApi={setCarouselApi}
      class="w-full"
      aria-label={t("demo.carouselLabel")}
      aria-roledescription={t("a11y.carouselRole")}
    >
      <CarouselContent>
        <CarouselItem aria-label={slideOneLabel} aria-roledescription={t("a11y.slideRole")}>
          <DemoAdversarialSlide {lang} />
        </CarouselItem>

        <CarouselItem aria-label={slideTwoLabel} aria-roledescription={t("a11y.slideRole")}>
          <DemoWatermarkSlide {lang} />
        </CarouselItem>
      </CarouselContent>

      <div class=":uno: mt-8 flex gap-4 items-center justify-center sm:mt-12">
        <button
          type="button"
          class=":uno: text-muted-foreground border border-muted-foreground/80 rounded-full inline-flex size-11 cursor-pointer transition-colors duration-200 items-center justify-center hover:text-foreground hover:border-foreground disabled:opacity-60 disabled:cursor-not-allowed sm:size-11 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          onclick={() => carouselApi?.scrollPrev()}
          disabled={!carouselApi?.canScrollPrev()}
          aria-label={t("demo.prevSlide")}
        >
          <Icon icon="lucide:arrow-left" class=":uno: size-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          class=":uno: text-muted-foreground border border-muted-foreground/80 rounded-full inline-flex size-11 cursor-pointer transition-colors duration-200 items-center justify-center hover:text-foreground hover:border-foreground disabled:opacity-60 disabled:cursor-not-allowed sm:size-11 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          onclick={() => carouselApi?.scrollNext()}
          disabled={!carouselApi?.canScrollNext()}
          aria-label={t("demo.nextSlide")}
        >
          <Icon icon="lucide:arrow-right" class=":uno: size-5" aria-hidden="true" />
        </button>
      </div>
    </Carousel>
  </div>
</section>
