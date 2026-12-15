<script lang="ts" module>
  import type { Locale } from "@/i18n/ui";

  export type CookieConsentProps = {
    lang: Locale;
  };
</script>

<script lang="ts">
  import { onMount, tick } from "svelte";
  import { on } from "svelte/events";

  import type { ConsentValue } from "@/lib/consent";

  import { getLocalePath, useTranslations } from "@/i18n/utils";
  import {
    CONSENT_DENIED,
    CONSENT_GRANTED,
    CONSENT_OPEN_EVENT,
    disableGoatCounter,
    getStoredConsent,
    loadGoatCounter,
    saveConsent,
    shouldLoadGoatCounter,
  } from "@/lib/consent";

  const { lang }: CookieConsentProps = $props();
  const t = $derived(useTranslations(lang));
  const cookiePolicyHref = $derived(getLocalePath(lang, "/cookie-policy"));

  let ready = $state(false);
  let consent = $state<ConsentValue | null>(null);
  let panelOpen = $state(false);
  let panelRef = $state<HTMLElement | null>(null);
  let returnFocusEl: HTMLElement | null = null;

  const panelButtonClass =
    ":uno: inline-flex min-h-11 items-center justify-center rounded-sm border border-muted-foreground/80 bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

  onMount(() => {
    consent = getStoredConsent();
    ready = true;
    panelOpen = consent === null;

    if (shouldLoadGoatCounter(consent)) loadGoatCounter(document);
  });

  $effect(() => {
    return on(window, CONSENT_OPEN_EVENT, () => {
      if (!panelOpen) {
        const active = document.activeElement;

        returnFocusEl = active instanceof HTMLElement ? active : null;
      }

      panelOpen = true;
      void tick().then(() => panelRef?.focus());
    });
  });

  function closePanel() {
    const target = returnFocusEl;

    returnFocusEl = null;
    panelOpen = false;

    if (target?.isConnected) {
      void tick().then(() => target.focus());
    }
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === "Escape" && consent !== null) {
      event.preventDefault();
      closePanel();
    }
  }

  function choose(value: ConsentValue) {
    saveConsent(value);
    consent = value;

    if (value === CONSENT_GRANTED) {
      loadGoatCounter(document);
    } else {
      disableGoatCounter();
    }

    closePanel();
  }
</script>

{#if ready && panelOpen}
  <aside
    bind:this={panelRef}
    id="cookie-consent"
    role="region"
    aria-labelledby="cookie-consent-heading"
    tabindex="-1"
    onkeydown={handleKeydown}
    class=":uno: border border-border rounded-xl bg-background/95 p-5 shadow-2xl backdrop-blur fixed inset-x-4 bottom-4 z-[90] mx-auto max-w-xl max-h-[80vh] overflow-y-auto focus:outline-none sm:p-6"
  >
    <h2 id="cookie-consent-heading" class=":uno: text-base text-foreground font-bold font-mono">
      {consent === null ? t("consent.bannerHeading") : t("consent.preferencesHeading")}
    </h2>
    <p class=":uno: text-sm text-muted-foreground leading-relaxed mt-2">
      {consent === null ? t("consent.bannerText") : t("consent.preferencesText")}
    </p>
    {#if consent === CONSENT_GRANTED}
      <p class=":uno: text-sm text-foreground mt-3">{t("consent.currentAccepted")}</p>
    {:else if consent === CONSENT_DENIED}
      <p class=":uno: text-sm text-foreground mt-3">{t("consent.currentRejected")}</p>
    {/if}
    <a
      href={cookiePolicyHref}
      class=":uno: text-sm text-primary underline underline-offset-4 inline-flex min-h-8 items-center mt-3 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background hover:text-foreground"
    >
      {t("consent.cookiePolicyLink")}
    </a>
    <div class=":uno: flex flex-wrap gap-3 mt-4">
      <button type="button" class={panelButtonClass} onclick={() => choose(CONSENT_GRANTED)}>
        {t("consent.accept")}
      </button>
      <button type="button" class={panelButtonClass} onclick={() => choose(CONSENT_DENIED)}>
        {t("consent.reject")}
      </button>
      {#if consent !== null}
        <button
          type="button"
          class=":uno: text-sm text-muted-foreground underline underline-offset-4 inline-flex min-h-11 items-center px-2 rounded-sm transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          onclick={closePanel}
        >
          {t("consent.close")}
        </button>
      {/if}
    </div>
  </aside>
{/if}
