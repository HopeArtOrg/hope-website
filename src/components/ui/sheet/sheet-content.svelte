<script lang="ts" module>
  import type { VariantProps } from "tailwind-variants";

  import { tv } from "tailwind-variants";

  export const sheetVariants = tv({
    base: "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out fixed z-50 flex flex-col gap-4 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500",
    variants: {
      side: {
        top: "data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top inset-x-0 top-0 h-auto border-b",
        bottom:
          "data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom inset-x-0 bottom-0 h-auto border-t",
        left: "data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left inset-y-0 left-0 h-full w-3/4 border-r sm:max-w-sm",
        right:
          "data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right inset-y-0 right-0 h-full w-3/4 border-l sm:max-w-sm",
      },
    },
    defaultVariants: {
      side: "right",
    },
  });

  export type Side = VariantProps<typeof sheetVariants>["side"];
</script>

<script lang="ts">
  import type { ComponentProps, Snippet } from "svelte";

  import Icon from "@iconify/svelte";
  import { Dialog as SheetPrimitive } from "bits-ui";

  import type { WithoutChildrenOrChild } from "@/lib/utils";

  import { cn } from "@/lib/utils";

  import SheetOverlay from "./sheet-overlay.svelte";
  import SheetPortal from "./sheet-portal.svelte";

  let {
    ref = $bindable(null),
    class: className,
    side = "right",
    portalProps,
    closeLabel = "Close",
    children,
    ...restProps
  }: WithoutChildrenOrChild<SheetPrimitive.ContentProps> & {
    portalProps?: WithoutChildrenOrChild<ComponentProps<typeof SheetPortal>>;
    side?: Side;
    closeLabel?: string;
    children: Snippet;
  } = $props();
</script>

<SheetPortal {...portalProps}>
  <SheetOverlay />
  <SheetPrimitive.Content
    bind:ref
    data-slot="sheet-content"
    class={cn(`:uno: ${sheetVariants({ side })}`, className)}
    {...restProps}
  >
    {@render children?.()}
    <SheetPrimitive.Close
      class=":uno: rounded-sm text-muted-foreground inline-flex size-10 items-center justify-center right-3 top-3 absolute ring-offset-background transition-colors hover:text-foreground disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      <Icon icon="lucide:x" class=":uno: size-5" aria-hidden="true" />
      <span class=":uno: sr-only">{closeLabel}</span>
    </SheetPrimitive.Close>
  </SheetPrimitive.Content>
</SheetPortal>
