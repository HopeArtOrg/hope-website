<script lang="ts" module>
  import type { Locale } from "@/i18n/ui";

  type GitHubRepoStats = {
    stargazers_count?: number;
  };

  function hasStarCount(
    data: GitHubRepoStats,
  ): data is GitHubRepoStats & { stargazers_count: number } {
    return typeof data.stargazers_count === "number";
  }

  export type DownloadActionsProps = {
    lang: Locale;
  };
</script>

<script lang="ts">
  import Icon from "@iconify/svelte";

  import { Button } from "@/components/ui/button";
  import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
  } from "@/components/ui/dropdown-menu";
  import { useTranslations } from "@/i18n/utils";
  import { detectPlatform, GITHUB_REPO, GITHUB_REPO_URL, platforms } from "@/lib/constants";
  import { cn } from "@/lib/utils";

  const { lang = "vn" }: DownloadActionsProps = $props();
  const t = useTranslations(lang);

  let starCount = $state<number | null>(null);
  let downloadOpen = $state(false);

  const detectedPlatform = $derived(detectPlatform());

  const altPlatforms = $derived(
    detectedPlatform ? platforms.filter((p) => p !== detectedPlatform) : platforms,
  );

  $effect(() => {
    const controller = new AbortController();
    fetch(`https://api.github.com/repos/${GITHUB_REPO}`, { signal: controller.signal })
      .then((res) => res.json())
      .then((data: GitHubRepoStats) => {
        if (hasStarCount(data)) starCount = data.stargazers_count;
      })
      .catch(() => {});

    return () => controller.abort();
  });

  function formatStars(count: number): string {
    if (count >= 1000) return `${(count / 1000).toFixed(1)}k`;

    return count.toString();
  }
</script>

<div class=":uno: flex flex-wrap gap-3 items-center justify-center lg:justify-start">
  <div class=":uno: inline-flex items-center">
    <Button
      size="lg"
      href={detectedPlatform?.href}
      target="_blank"
      rel="noopener noreferrer"
      class="rounded-r-none gap-2"
      aria-haspopup={detectedPlatform ? undefined : "menu"}
      aria-expanded={detectedPlatform ? undefined : downloadOpen}
      onclick={detectedPlatform
        ? undefined
        : () => {
            downloadOpen = !downloadOpen;
          }}
    >
      <Icon
        icon={detectedPlatform?.icon ?? "lucide:download"}
        class=":uno: size-4"
        aria-hidden="true"
      />
      {#if detectedPlatform}
        {t("hero.downloadFor")}
        {detectedPlatform.name}
        <span class=":uno: text-primary-foreground font-mono">{detectedPlatform.arch}</span>
        <span class=":uno: sr-only">({t("a11y.opensInNewTab")})</span>
      {:else}
        {t("hero.download")}
      {/if}
    </Button>
    <DropdownMenu bind:open={downloadOpen}>
      <DropdownMenuTrigger>
        {#snippet child({ props })}
          <Button
            {...props}
            size="lg"
            class="px-2.5 border-l border-primary-foreground/20 rounded-l-none"
            aria-label={t("hero.moreDownloads")}
          >
            <Icon
              icon="lucide:chevron-down"
              class={cn(
                ":uno: size-3.5 transition-transform duration-200",
                downloadOpen && "rotate-180",
              )}
              aria-hidden="true"
            />
          </Button>
        {/snippet}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {#each altPlatforms as platform, i (platform.index)}
          {#if i > 0}
            <DropdownMenuSeparator />
          {/if}
          <DropdownMenuItem
            onSelect={() => window.open(platform.href, "_blank", "noopener,noreferrer")}
            class="flex gap-2 cursor-pointer items-center"
          >
            <Icon icon={platform.icon} class=":uno: size-4" aria-hidden="true" />
            {platform.name}
            <span class=":uno: text-muted-foreground font-mono">{platform.arch}</span>
            <span class=":uno: sr-only">({t("a11y.opensInNewTab")})</span>
          </DropdownMenuItem>
        {/each}
      </DropdownMenuContent>
    </DropdownMenu>
  </div>

  <Button
    variant="outline"
    size="lg"
    href={GITHUB_REPO_URL}
    target="_blank"
    rel="noopener noreferrer"
    class="gap-2"
  >
    <Icon icon="lucide:github" class=":uno: size-4" aria-hidden="true" />
    {t("hero.github")}
    {#if starCount !== null}
      <span class=":uno: text-muted-foreground pl-2 border-l border-border flex gap-1 items-center">
        <Icon icon="lucide:star" class=":uno: size-3.5" aria-hidden="true" />
        {formatStars(starCount)}
      </span>
    {/if}
    <span class=":uno: sr-only">({t("a11y.opensInNewTab")})</span>
  </Button>
</div>
