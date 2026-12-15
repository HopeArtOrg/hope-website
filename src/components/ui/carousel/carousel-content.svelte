<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";

  import emblaCarouselSvelte from "embla-carousel-svelte";

  import type { WithElementRef } from "@/lib/utils";

  import { cn } from "@/lib/utils";

  import { getEmblaContext } from "./context";

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> = $props();

  const emblaCtx = getEmblaContext("<Carousel.Content/>");
</script>

<div
  data-slot="carousel-content"
  class=":uno: overflow-hidden"
  use:emblaCarouselSvelte={{
    options: {
      container: "[data-embla-container]",
      slides: "[data-embla-slide]",
      ...emblaCtx.options,
      axis: emblaCtx.orientation === "horizontal" ? "x" : "y",
    },
    plugins: emblaCtx.plugins,
  }}
  onemblaInit={emblaCtx.onInit}
>
  <div
    bind:this={ref}
    class={cn(
      ":uno: flex",
      emblaCtx.orientation === "horizontal" ? "-ms-4" : "-mt-4 flex-col",
      className,
    )}
    data-embla-container=""
    {...restProps}
  >
    {@render children?.()}
  </div>
</div>
