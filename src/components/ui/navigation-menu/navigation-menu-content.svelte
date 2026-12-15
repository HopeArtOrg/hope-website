<script lang="ts">
  import { NavigationMenu as NavigationMenuPrimitive } from "bits-ui";

  import { cn } from "@/lib/utils";

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: NavigationMenuPrimitive.ContentProps = $props();
</script>

<NavigationMenuPrimitive.Content
  bind:ref
  data-slot="navigation-menu-content"
  class={cn(
    ":uno: data-[motion^=from-]:animate-in data-[motion^=to-]:animate-out data-[motion^=from-]:fade-in data-[motion^=to-]:fade-out data-[motion=from-end]:slide-in-from-right-52 data-[motion=from-start]:slide-in-from-left-52 data-[motion=to-end]:slide-out-to-right-52 data-[motion=to-start]:slide-out-to-left-52 left-0 top-0 w-full p-2 pr-2.5 md:absolute md:w-auto",
    "group-data-[viewport=false]:bg-popover group-data-[viewport=false]:text-popover-foreground group-data-[viewport=false]:data-[state=open]:animate-in group-data-[viewport=false]:data-[state=closed]:animate-out group-data-[viewport=false]:data-[state=closed]:zoom-out-95 group-data-[viewport=false]:data-[state=open]:zoom-in-95 group-data-[viewport=false]:data-[state=open]:fade-in-0 group-data-[viewport=false]:data-[state=closed]:fade-out-0 group-data-[viewport=false]:top-full group-data-[viewport=false]:mt-1.5 group-data-[viewport=false]:overflow-hidden group-data-[viewport=false]:rounded-sm group-data-[viewport=false]:border group-data-[viewport=false]:shadow group-data-[viewport=false]:duration-200 [&_[data-slot=navigation-menu-link]:focus]:ring-0 [&_[data-slot=navigation-menu-link]:focus]:outline-none",
    className,
  )}
  {...restProps}
/>
