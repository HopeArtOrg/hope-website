<script lang="ts" module>
  export type ScrollDownPillProps = {
    label: string;
    onclick?: () => void;
  };
</script>

<script lang="ts">
  import gsap from "gsap";
  import { on } from "svelte/events";

  import { prefersReducedMotion } from "@/lib/utils";

  const { label, onclick }: ScrollDownPillProps = $props();

  let pillRef = $state<HTMLButtonElement | null>(null);
  let dotRef = $state<HTMLSpanElement | null>(null);

  $effect(() => {
    if (!dotRef || !pillRef || prefersReducedMotion()) return;

    let tween: gsap.core.Tween | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        const isVisible = entries[0]?.isIntersecting ?? false;

        if (isVisible && !tween) {
          tween = gsap.to(dotRef!, {
            y: 10,
            duration: 1.2,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          });
        } else if (!isVisible && tween) {
          tween.kill();
          tween = null;
          gsap.set(dotRef!, { y: 0 });
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(pillRef);

    return () => {
      observer.disconnect();
      tween?.kill();
    };
  });

  $effect(() => {
    if (!pillRef || !dotRef) return;

    const innerPill = pillRef.querySelector("div");

    if (!innerPill) return;

    const tl = gsap.timeline({ paused: true });
    tl.to(
      innerPill,
      {
        borderColor: "rgba(var(--foreground), 0.6)",
        duration: 0.3,
        ease: "power2.out",
      },
      0,
    );
    tl.to(
      dotRef,
      {
        backgroundColor: "rgba(var(--foreground), 0.8)",
        duration: 0.3,
        ease: "power2.out",
      },
      0,
    );

    const onEnter = () => {
      tl.play();
    };

    const onLeave = () => {
      tl.reverse();
    };

    const offMouseEnter = on(pillRef, "mouseenter", onEnter);
    const offMouseLeave = on(pillRef, "mouseleave", onLeave);

    return () => {
      offMouseEnter();
      offMouseLeave();
      tl.kill();
    };
  });

  $effect(() => {
    if (!pillRef) return;

    if (prefersReducedMotion()) {
      gsap.set(pillRef, { autoAlpha: 1 });

      return;
    }

    const tween = gsap.fromTo(
      pillRef,
      {
        autoAlpha: 0,
        y: 10,
      },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.6,
        delay: 0.3,
        ease: "power2.out",
      },
    );

    return () => {
      tween.kill();
    };
  });
</script>

<button
  bind:this={pillRef}
  type="button"
  class=":uno: p-2 -m-2 outline-none rounded-full border-none bg-transparent flex flex-col gap-2 invisible cursor-pointer items-center focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
  aria-label={label}
  {onclick}
>
  <div
    class=":uno: pt-2 border border-muted-foreground/80 rounded-full flex h-10 w-6 transition-colors duration-300 items-start justify-center relative"
  >
    <span
      bind:this={dotRef}
      class=":uno: rounded-full bg-muted-foreground h-2 w-1.5 block transition-colors duration-300"
    ></span>
  </div>
</button>
