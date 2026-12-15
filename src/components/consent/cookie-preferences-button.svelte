<script lang="ts" module>
  import type { Locale } from "@/i18n/ui";

  export type CookiePreferencesButtonProps = {
    lang: Locale;
  };
</script>

<script lang="ts">
  import { useTranslations } from "@/i18n/utils";
  import { CONSENT_OPEN_EVENT } from "@/lib/consent";

  const { lang }: CookiePreferencesButtonProps = $props();
  const t = $derived(useTranslations(lang));

  function openPreferences() {
    window.dispatchEvent(new CustomEvent(CONSENT_OPEN_EVENT));
  }
</script>

<button
  type="button"
  onclick={openPreferences}
  class=":uno: text-sm text-muted-foreground w-fit min-h-8 inline-flex items-center py-1 rounded-sm transition-colors duration-300 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
>
  {t("footer.cookiePreferences")}
</button>
