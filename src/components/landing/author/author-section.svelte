<script lang="ts" module>
  import type { Locale } from "@/i18n/ui";

  export type AuthorSectionProps = {
    lang: Locale;
  };
</script>

<script lang="ts">
  import Icon from "@iconify/svelte";

  import type { CarouselAPI } from "@/components/ui/carousel/context";

  import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
  import { CornerBrackets } from "@/components/ui/corner-brackets";
  import { DefinitionPanel } from "@/components/ui/definition-panel";
  import { formatMessage, useTranslations } from "@/i18n/utils";
  import { animateScrollReveal } from "@/lib/animation-utils";

  import haru1 from "./assets/haru-1.jpg?enhanced&w=240;280;320;480;640";
  import haru2 from "./assets/haru-2.jpg?enhanced&w=240;280;320;480;640";
  import noah1 from "./assets/noah-1.jpg?enhanced&w=240;280;320;480;640";
  import noah2 from "./assets/noah-2.jpg?enhanced&w=240;280;320;480;640";
  import AuthorSlide from "./author-slide.svelte";

  const { lang = "vn" }: AuthorSectionProps = $props();
  const t = useTranslations(lang);

  const haruyuName = $derived(t("author.haruyuName"));
  const noahName = $derived(t("author.noahName"));

  const haruyuSlideLabel = $derived(
    formatMessage(t("author.slideLabel"), { current: "1", total: "2", name: haruyuName }),
  );

  const noahSlideLabel = $derived(
    formatMessage(t("author.slideLabel"), { current: "2", total: "2", name: noahName }),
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

    return animateScrollReveal({
      trigger: sectionEl,
      elements: [carouselWrapper],
      definitionEl: definitionRef ?? undefined,
    });
  });
</script>

<section
  bind:this={sectionEl}
  id="author"
  class=":uno: mx-auto px-4 py-12 flex max-w-screen-xl items-center justify-center relative min-h-dvh lg:py-24 sm:px-6 sm:py-16"
>
  <CornerBrackets />

  <DefinitionPanel bind:ref={definitionRef} position="left" vertical class=":uno: font-primary">
    <span class=":uno: text-sm text-right">
      Hi vọng
      <Icon icon="lucide:star" class=":uno: size-3.5 inline" aria-hidden="true" />
      <br />
      <span class=":uno: font-mono">/hi vɔŋ/</span>
      <br />
      <span class=":uno: italic">danh từ</span>
    </span>
    <div class=":uno: bg-muted-foreground/30 h-8 w-px self-end"></div>
    <span class=":uno: text-sm leading-relaxed text-right italic">
      Tin tưởng, mong chờ
      <br />
      điều tốt đẹp sẽ đến
      <br />
      trong tương lai.
    </span>
  </DefinitionPanel>

  <div bind:this={carouselWrapper} class=":uno: w-full invisible">
    <Carousel
      opts={{ loop: true, align: "center" }}
      setApi={setCarouselApi}
      class="w-full"
      aria-label={t("author.carouselLabel")}
      aria-roledescription={t("a11y.carouselRole")}
    >
      <CarouselContent>
        <CarouselItem aria-label={haruyuSlideLabel} aria-roledescription={t("a11y.slideRole")}>
          <AuthorSlide {lang} authorKey="haruyu">
            {#snippet frontImage()}
              <enhanced:img
                sizes="(min-width: 768px) 320px, (min-width: 640px) 280px, 240px"
                src={haru1}
                alt={formatMessage(t("author.photoAlt"), { name: haruyuName })}
                loading="lazy"
                decoding="async"
                class=":uno: h-full w-full object-cover"
              />
            {/snippet}
            {#snippet backImage()}
              <enhanced:img
                sizes="(min-width: 768px) 320px, (min-width: 640px) 280px, 240px"
                src={haru2}
                alt={formatMessage(t("author.photoAltBack"), { name: haruyuName })}
                loading="lazy"
                decoding="async"
                class=":uno: h-full w-full object-cover"
              />
            {/snippet}
          </AuthorSlide>
        </CarouselItem>

        <CarouselItem aria-label={noahSlideLabel} aria-roledescription={t("a11y.slideRole")}>
          <AuthorSlide {lang} authorKey="noah">
            {#snippet frontImage()}
              <enhanced:img
                sizes="(min-width: 768px) 320px, (min-width: 640px) 280px, 240px"
                src={noah1}
                alt={formatMessage(t("author.photoAlt"), { name: noahName })}
                loading="lazy"
                decoding="async"
                class=":uno: h-full w-full object-cover"
              />
            {/snippet}
            {#snippet backImage()}
              <enhanced:img
                sizes="(min-width: 768px) 320px, (min-width: 640px) 280px, 240px"
                src={noah2}
                alt={formatMessage(t("author.photoAltBack"), { name: noahName })}
                loading="lazy"
                decoding="async"
                class=":uno: h-full w-full object-cover"
              />
            {/snippet}
          </AuthorSlide>
        </CarouselItem>
      </CarouselContent>

      <div class=":uno: mt-8 flex gap-4 items-center justify-center sm:mt-12">
        <button
          type="button"
          class=":uno: text-muted-foreground border border-muted-foreground/80 rounded-full inline-flex size-11 cursor-pointer transition-colors duration-200 items-center justify-center hover:text-foreground hover:border-foreground disabled:opacity-60 disabled:cursor-not-allowed sm:size-11 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          onclick={() => carouselApi?.scrollPrev()}
          disabled={!carouselApi?.canScrollPrev()}
          aria-label={t("author.prevSlide")}
        >
          <Icon icon="lucide:arrow-left" class=":uno: size-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          class=":uno: text-muted-foreground border border-muted-foreground/80 rounded-full inline-flex size-11 cursor-pointer transition-colors duration-200 items-center justify-center hover:text-foreground hover:border-foreground disabled:opacity-60 disabled:cursor-not-allowed sm:size-11 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          onclick={() => carouselApi?.scrollNext()}
          disabled={!carouselApi?.canScrollNext()}
          aria-label={t("author.nextSlide")}
        >
          <Icon icon="lucide:arrow-right" class=":uno: size-5" aria-hidden="true" />
        </button>
      </div>
    </Carousel>
  </div>
</section>
