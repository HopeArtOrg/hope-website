<script lang="ts" module>
  export type MessageRowProps = {
    messageText: string;
    messageColor: string;
    messageLightColor: string;
    repeatCount: number;
    centerIndex: number;
  };
</script>

<script lang="ts">
  import Icon from "@iconify/svelte";

  const {
    messageText,
    messageColor,
    messageLightColor,
    repeatCount,
    centerIndex,
  }: MessageRowProps = $props();
</script>

{#each Array.from({ length: repeatCount }) as _, colIndex (colIndex)}
  <span
    class=":uno: text-2xl text-muted-foreground/90 dark:text-muted-foreground/80 tracking-tight font-mono font-semibold shrink-0 select-none lowercase md:text-4xl sm:text-3xl"
    class:message-center={colIndex === centerIndex}
    style={colIndex === centerIndex
      ? `--message-light: ${messageLightColor}; --message-dark: ${messageColor};`
      : undefined}
  >
    {messageText}
  </span>
  <span
    class=":uno: text-muted-foreground/90 dark:text-muted-foreground/80 shrink-0"
    aria-hidden="true"
  >
    <Icon icon="lucide:star" class=":uno: size-1.5 fill-current stroke-0 sm:size-2" />
  </span>
{/each}

<style>
  .message-center {
    color: var(--message-light);
  }

  :global(.dark) .message-center {
    color: var(--message-dark);
  }
</style>
