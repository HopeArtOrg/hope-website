<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";

  import type { WithElementRef } from "@/lib/utils";

  import { cn } from "@/lib/utils";

  import { getEmblaContext } from "./context";

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> = $props();

  const emblaCtx = getEmblaContext("<Carousel.Item/>");
</script>

<div
  bind:this={ref}
  data-slot="carousel-item"
  role="group"
  aria-roledescription="slide"
  class={cn(
    ":uno: min-w-0 shrink-0 grow-0 basis-full",
    emblaCtx.orientation === "horizontal" ? "ps-4" : "pt-4",
    className,
  )}
  data-embla-slide=""
  {...restProps}
>
  {@render children?.()}
</div>
