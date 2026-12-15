import en from "./en.json";
import vn from "./vn.json";

type Leaves<T> = {
  [K in keyof T & string]: T[K] extends string
    ? K
    : T[K] extends Record<string, string>
      ? `${K}.${keyof T[K] & string}`
      : never;
}[keyof T & string];

function isString(value: string | Record<string, string>): value is string {
  return typeof value === "string";
}

function flatten(obj: Record<string, string | Record<string, string>>, prefix = "") {
  const result: Record<string, string> = {};

  for (const key of Object.keys(obj)) {
    const value = obj[key];
    const fullKey = prefix ? `${prefix}.${key}` : key;

    if (isString(value)) {
      result[fullKey] = value;
    } else {
      Object.assign(result, flatten(value, fullKey));
    }
  }

  return result;
}

export const languages = {
  vn: "Tiếng Việt",
  en: "English",
} as const;

export const defaultLang = "vn";
export const showDefaultLang = false;

export const ui = {
  en: flatten(en),
  vn: flatten(vn),
};

export type Locale = keyof typeof languages;

export type TranslationKey = Leaves<typeof vn>;
