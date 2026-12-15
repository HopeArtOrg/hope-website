<script lang="ts" module>
  import type { Locale } from "@/i18n/ui";

  export type DownloadActionsProps = {
    lang: Locale;
  };
</script>

<script lang="ts">
  import Icon from "@iconify/svelte";

  import type { GitHubRepoStats } from "@/lib/github-stars";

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
  import {
    getSessionStarStorage,
    parseStarCount,
    readStarCache,
    writeStarCache,
  } from "@/lib/github-stars";
  import { cn } from "@/lib/utils";

  const REQUEST_TIMEOUT_MS = 8000;

  const { lang = "vn" }: DownloadActionsProps = $props();
  const t = useTranslations(lang);

  let starCount = $state<number | null>(null);
  let starStatus = $state<"loading" | "loaded" | "unavailable">("loading");
  let downloadOpen = $state(false);

  const detectedPlatform = $derived(detectPlatform());

  const altPlatforms = $derived(
    detectedPlatform ? platforms.filter((p) => p !== detectedPlatform) : platforms,
  );

  $effect(() => {
    const storage = getSessionStarStorage();
    const cached = readStarCache(storage, Date.now());

    if (cached !== null) {
      starCount = cached;
      starStatus = "loaded";

      return;
    }

    let disposed = false;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    starStatus = "loading";

    fetch(`https://api.github.com/repos/${GITHUB_REPO}`, {
      signal: controller.signal,
      headers: { Accept: "application/vnd.github+json" },
    })
      .then((res) => {
        if (!res.ok) throw new Error();

        return res.json();
      })
      .then((data: GitHubRepoStats) => {
        const count = parseStarCount(data);

        if (count === null) {
          starStatus = "unavailable";

          return;
        }

        starCount = count;
        starStatus = "loaded";
        writeStarCache(storage, count, Date.now());
      })
      .catch(() => {
        if (!disposed) starStatus = "unavailable";
      })
      .finally(() => clearTimeout(timeoutId));

    return () => {
      disposed = true;
      clearTimeout(timeoutId);
      controller.abort();
    };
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
    aria-busy={starStatus === "loading"}
  >
    <Icon icon="lucide:github" class=":uno: size-4" aria-hidden="true" />
    {t("hero.github")}
    {#if starStatus === "loading"}
      <span
        class=":uno: text-muted-foreground pl-2 border-l border-border min-w-16 flex gap-1 items-center"
        aria-hidden="true"
      >
        <span class=":uno: bg-muted rounded-full size-3.5 animate-pulse motion-reduce:animate-none"
        ></span>
        <span class=":uno: bg-muted rounded h-3 w-8 animate-pulse motion-reduce:animate-none"
        ></span>
      </span>
      <span class=":uno: sr-only" role="status" aria-live="polite">
        {t("hero.githubStarsLoading")}
      </span>
    {:else if starCount !== null}
      <span
        class=":uno: text-muted-foreground pl-2 border-l border-border min-w-16 flex gap-1 items-center"
      >
        <Icon icon="lucide:star" class=":uno: size-3.5" aria-hidden="true" />
        {formatStars(starCount)}
      </span>
    {:else}
      <span
        class=":uno: text-muted-foreground pl-2 border-l border-border min-w-16 invisible flex gap-1 items-center"
        aria-hidden="true"
      >
        <Icon icon="lucide:star" class=":uno: size-3.5" />
        00
      </span>
    {/if}
    <span class=":uno: sr-only">({t("a11y.opensInNewTab")})</span>
  </Button>
</div>
