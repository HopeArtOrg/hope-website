<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";

  import type { WithElementRef } from "@/lib/utils";

  import { cn } from "@/lib/utils";

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> = $props();
</script>

<div
  bind:this={ref}
  data-slot="card"
  class={cn(
    ":uno: bg-card text-card-foreground flex flex-col gap-6 rounded-sm border py-6 shadow-sm",
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>
