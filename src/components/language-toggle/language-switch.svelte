<script lang="ts" module>
  import type { Locale } from "@/i18n/ui";

  export type LanguageSwitchProps = {
    currentLocale: Locale;
    locales: Array<{ code: Locale; href: string }>;
  };
</script>

<script lang="ts">
  import { languages } from "@/i18n/ui";
  import { getHtmlLang, useTranslations } from "@/i18n/utils";
  import { cn } from "@/lib/utils";

  const { currentLocale, locales }: LanguageSwitchProps = $props();
  const t = useTranslations(currentLocale);
</script>

<nav
  aria-label={t("language.label")}
  class=":uno: p-0.5 rounded-sm bg-muted inline-flex h-11 w-fit items-center"
>
  {#each locales as locale (locale.code)}
    <a
      href={locale.href}
      aria-current={locale.code === currentLocale ? "page" : undefined}
      aria-label={`${locale.code.toUpperCase()} - ${languages[locale.code]}`}
      hreflang={getHtmlLang(locale.code)}
      class={cn(
        ":uno: text-xs tracking-wide font-medium px-3 rounded-sm inline-flex h-10 cursor-pointer transition-all duration-200 items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        locale.code === currentLocale
          ? "text-foreground bg-background shadow-sm"
          : "text-muted-foreground hover:text-foreground",
      )}
    >
      {locale.code.toUpperCase()}
    </a>
  {/each}
</nav>
