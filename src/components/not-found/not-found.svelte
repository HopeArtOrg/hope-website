<script lang="ts" module>
  type NotFoundProps = {
    homeHref: string;
    heading: string;
    description: string;
    homeLabel: string;
  };
</script>

<script lang="ts">
  import { onMount } from "svelte";

  import { initNotFoundAnimations } from "./animations";

  const { description, heading, homeHref, homeLabel }: NotFoundProps = $props();

  let container: HTMLElement;
  let title: HTMLElement;
  let content: HTMLElement;

  onMount(() => {
    const cleanup = initNotFoundAnimations(title, content);

    return cleanup;
  });
</script>

<div
  bind:this={container}
  class=":uno: px-6 text-center flex flex-col min-h-[70vh] items-center justify-center relative overflow-hidden"
>
  <div
    class=":uno: bg-[radial-gradient(circle_at_center,var(--un-preset-shadcn-accent)_0%,transparent_70%)] opacity-20 pointer-events-none inset-0 absolute"
    aria-hidden="true"
  ></div>

  <div
    bind:this={title}
    aria-hidden="true"
    class=":uno: text-[12rem] text-muted-foreground/20 leading-none font-outline select-none md:text-[20rem]"
  >
    404
  </div>

  <div bind:this={content} class=":uno: flex flex-col gap-6 items-center z-10 -mt-12 md:-mt-20">
    <div class=":uno: space-y-2">
      <h1 class=":uno: text-2xl tracking-tight font-medium md:text-3xl">
        {heading}
      </h1>
      <p class=":uno: text-muted-foreground mx-auto max-w-md">
        {description}
      </p>
    </div>

    <a
      href={homeHref}
      class=":uno: text-primary-foreground font-medium px-8 py-3 rounded-full bg-primary inline-flex shadow-lg shadow-primary/20 transition-all duration-300 items-center justify-center active:scale-95 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      {homeLabel}
    </a>
  </div>
</div>
