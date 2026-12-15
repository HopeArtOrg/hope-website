export const CONSENT_STORAGE_KEY = "hope-analytics-consent";
export const CONSENT_GRANTED = "granted";
export const CONSENT_DENIED = "denied";
export const CONSENT_OPEN_EVENT = "hope:open-consent";
export const GOATCOUNTER_ENDPOINT = "https://noahtran.goatcounter.com/count";
export const GOATCOUNTER_SCRIPT_URL = "https://gc.zgo.at/count.js";
export const GOATCOUNTER_SCRIPT_ATTRIBUTE = "data-hope-analytics";

export type ConsentValue = typeof CONSENT_GRANTED | typeof CONSENT_DENIED;

export type ConsentStorage = {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
};

export type GoatCounterConfig = {
  src: string;
  endpoint: string;
  settings: {
    no_onload: boolean;
    no_events: boolean;
  };
  pageview: {
    no_session: boolean;
  };
  attribute: string;
};

type GoatCounterApi = {
  no_onload?: boolean;
  no_events?: boolean;
  count?: (vars?: { no_session?: boolean }) => void;
  url?: () => string | undefined;
  filter?: () => string | false;
};

type AnalyticsWindow = Window & {
  goatcounter?: GoatCounterApi;
};

let analyticsActive = false;

export function parseConsent(value: string | null | undefined): ConsentValue | null {
  if (value === CONSENT_GRANTED || value === CONSENT_DENIED) return value;

  return null;
}

export function readConsent(storage: ConsentStorage | null | undefined): ConsentValue | null {
  if (!storage) return null;

  try {
    return parseConsent(storage.getItem(CONSENT_STORAGE_KEY));
  } catch {
    return null;
  }
}

export function writeConsent(
  value: ConsentValue,
  storage: ConsentStorage | null | undefined,
): void {
  if (!storage) return;

  try {
    storage.setItem(CONSENT_STORAGE_KEY, value);
  } catch {
    return;
  }
}

function getBrowserStorage(): ConsentStorage | null {
  try {
    if (typeof localStorage === "undefined") return null;

    return localStorage;
  } catch {
    return null;
  }
}

export function getStoredConsent(): ConsentValue | null {
  return readConsent(getBrowserStorage());
}

export function saveConsent(value: ConsentValue): void {
  writeConsent(value, getBrowserStorage());
}

export function shouldLoadGoatCounter(consent: ConsentValue | null): boolean {
  return consent === CONSENT_GRANTED;
}

export function createGoatCounterConfig(): GoatCounterConfig {
  return {
    src: GOATCOUNTER_SCRIPT_URL,
    endpoint: GOATCOUNTER_ENDPOINT,
    settings: {
      no_onload: true,
      no_events: true,
    },
    pageview: {
      no_session: true,
    },
    attribute: GOATCOUNTER_SCRIPT_ATTRIBUTE,
  };
}

function getAnalyticsWindow(): AnalyticsWindow {
  return window;
}

export function hasAnalyticsScript(doc: Document): boolean {
  return doc.querySelector(`script[${GOATCOUNTER_SCRIPT_ATTRIBUTE}]`) !== null;
}

export function loadGoatCounter(doc: Document): boolean {
  if (hasAnalyticsScript(doc)) return false;

  const config = createGoatCounterConfig();

  analyticsActive = true;
  getAnalyticsWindow().goatcounter = {
    no_onload: config.settings.no_onload,
    no_events: config.settings.no_events,
  };

  const script = doc.createElement("script");

  script.src = config.src;
  script.async = true;
  script.setAttribute("data-goatcounter", config.endpoint);
  script.setAttribute("data-goatcounter-settings", JSON.stringify(config.settings));
  script.setAttribute(config.attribute, "goatcounter");
  script.addEventListener("load", () => {
    if (!analyticsActive) return;

    const api = getAnalyticsWindow().goatcounter;

    api?.count?.(config.pageview);
  });

  doc.head.appendChild(script);

  return true;
}

export function disableGoatCounter(): void {
  analyticsActive = false;

  if (typeof document !== "undefined") {
    docScripts(document).forEach((script) => script.remove());
  }

  if (typeof window === "undefined") return;

  Object.assign(window, {
    goatcounter: {
      no_onload: true,
      no_events: true,
      count: () => undefined,
      url: () => undefined,
      filter: () => "consent-withdrawn",
    } satisfies GoatCounterApi,
  });
}

function docScripts(doc: Document): NodeListOf<HTMLScriptElement> {
  return doc.querySelectorAll(`script[${GOATCOUNTER_SCRIPT_ATTRIBUTE}]`);
}
