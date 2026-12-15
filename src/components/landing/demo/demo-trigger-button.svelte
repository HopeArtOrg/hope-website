<script lang="ts" module>
  export type DemoTriggerButtonProps = {
    label: string;
    onclick: () => void;
    explosionContainerRef: HTMLDivElement | null;
    triggerBtnRef: HTMLButtonElement | null;
  };
</script>

<script lang="ts">
  let {
    label,
    onclick,
    explosionContainerRef = $bindable(null),
    triggerBtnRef = $bindable(null),
  }: DemoTriggerButtonProps = $props();
</script>

<div class=":uno: mt-6 flex items-center justify-center relative sm:mt-8">
  <div
    bind:this={explosionContainerRef}
    class=":uno: text-muted-foreground flex pointer-events-none items-center inset-0 justify-center absolute z-10 overflow-visible"
    aria-hidden="true"
  ></div>
  <button
    bind:this={triggerBtnRef}
    type="button"
    class=":uno: cursor-pointer transition-transform duration-200 ease-out relative z-20 p-2 rounded-full active:scale-95 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    {onclick}
    aria-label={label}
  >
    <img
      src="/logo.svg"
      alt=""
      width="48"
      height="48"
      loading="lazy"
      decoding="async"
      class=":uno: size-10 sm:size-12"
      aria-hidden="true"
    />
  </button>
</div>
