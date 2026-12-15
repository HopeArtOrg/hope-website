<script lang="ts">
  import Icon from "@iconify/svelte";

  import type { Locale } from "@/i18n/ui";

  import { useTranslations } from "@/i18n/utils";
  import { cn } from "@/lib/utils";
  import { useThemeStore } from "@/stores/use-theme.svelte";

  const { lang }: { lang: Locale } = $props();

  const themeStore = useThemeStore();
  const t = $derived(useTranslations(lang));

  const options = $derived([
    { value: "light" as const, icon: "lucide:sun", label: t("theme.light") },
    { value: "dark" as const, icon: "lucide:moon", label: t("theme.dark") },
    { value: "system" as const, icon: "lucide:monitor", label: t("theme.system") },
  ]);
</script>

<div
  class=":uno: p-0.5 rounded-sm bg-muted inline-flex h-11 w-fit items-center"
  role="group"
  aria-label={t("theme.label")}
>
  {#each options as option (option.value)}
    <button
      type="button"
      aria-pressed={themeStore.current === option.value}
      class={cn(
        ":uno: text-xs font-medium px-3 rounded-sm inline-flex gap-1.5 h-10 cursor-pointer transition-all duration-200 items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        themeStore.current === option.value
          ? "text-foreground bg-background shadow-sm"
          : "text-muted-foreground hover:text-foreground",
      )}
      onclick={() => (themeStore.current = option.value)}
    >
      <Icon icon={option.icon} class=":uno: size-3.5" aria-hidden="true" />
      <span>{option.label}</span>
    </button>
  {/each}
</div>
