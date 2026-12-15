<script lang="ts">
  import Icon from "@iconify/svelte";

  import type { Locale } from "@/i18n/ui";

  import { useTranslations } from "@/i18n/utils";
  import { useThemeStore } from "@/stores/use-theme.svelte";

  const { lang }: { lang: Locale } = $props();

  const themeStore = useThemeStore();
  const t = $derived(useTranslations(lang));
</script>

<button
  type="button"
  onclick={() => themeStore.toggle()}
  class=":uno: text-muted-foreground rounded-sm flex size-11 cursor-pointer transition-all duration-500 items-center justify-center relative hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:size-11 sm:hover:drop-shadow-[0_0_10px_oklch(var(--color-primary)/0.6)] hover:drop-shadow-[0_0_8px_oklch(0.55_0.04_255/0.5)]"
  aria-label={t("theme.toggle")}
>
  {#key themeStore.current}
    <Icon
      icon={themeStore.current === "dark" ? "lucide:moon" : "lucide:sun"}
      class=":uno: size-5 duration-500 animate-in fade-in zoom-in-75"
      aria-hidden="true"
    />
  {/key}
</button>
