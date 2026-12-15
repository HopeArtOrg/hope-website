<script lang="ts">
  import type { WithoutChildren } from "bits-ui";

  import Icon from "@iconify/svelte";

  import type { Props } from "@/components/ui/button";

  import { Button } from "@/components/ui/button";
  import { cn } from "@/lib/utils";

  import { getEmblaContext } from "./context";

  let {
    ref = $bindable(null),
    class: className,
    variant = "outline",
    size = "icon",
    ...restProps
  }: WithoutChildren<Props> = $props();

  const emblaCtx = getEmblaContext("<Carousel.Next/>");
</script>

<Button
  data-slot="carousel-next"
  {variant}
  {size}
  aria-disabled={!emblaCtx.canScrollNext}
  class={cn(
    ":uno: absolute size-8 rounded-full",
    emblaCtx.orientation === "horizontal"
      ? "-end-12 top-1/2 -translate-y-1/2"
      : "start-1/2 -bottom-12 -translate-x-1/2 rotate-90",
    className,
  )}
  onclick={emblaCtx.scrollNext}
  onkeydown={emblaCtx.handleKeyDown}
  bind:ref
  {...restProps}
>
  <Icon icon="lucide:arrow-right" class=":uno: size-4" />
  <span class=":uno: sr-only">Next slide</span>
</Button>
