<script lang="ts">
  import { NavigationMenu as NavigationMenuPrimitive } from "bits-ui";

  import { cn } from "@/lib/utils";

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: NavigationMenuPrimitive.IndicatorProps = $props();
</script>

<NavigationMenuPrimitive.Indicator
  bind:ref
  data-slot="navigation-menu-indicator"
  class={cn(
    ":uno: data-[state=visible]:animate-in data-[state=hidden]:animate-out data-[state=hidden]:fade-out data-[state=visible]:fade-in top-full z-[1] flex h-1.5 items-end justify-center overflow-hidden",
    className,
  )}
  {...restProps}
>
  <div class=":uno: rounded-tl-sm bg-border h-2 w-2 shadow-md rotate-45 top-[60%] relative"></div>
</NavigationMenuPrimitive.Indicator>
