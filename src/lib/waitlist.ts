export type WaitlistValues = {
  name: string;
  email: string;
  brand: string;
  storeUrl: string;
  website?: string;
};

export type WaitlistField = "name" | "email" | "brand" | "storeUrl";
export type WaitlistErrors = Partial<Record<WaitlistField, string>>;

const LIMITS = {
  name: 80,
  email: 254,
  brand: 100,
  storeUrl: 254,
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
const HOST_PATTERN =
  /^(?=.{4,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i;

function clean(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

export function normalizeWaitlistInput(raw: unknown): WaitlistValues {
  const value =
    raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};

  return {
    name: clean(value.name, LIMITS.name),
    email: clean(value.email, LIMITS.email).toLowerCase(),
    brand: clean(value.brand, LIMITS.brand),
    storeUrl: clean(value.storeUrl, LIMITS.storeUrl),
    website: typeof value.website === "string" ? value.website.slice(0, 200) : "",
  };
}

export function parseStoreUrl(value: string): URL | null {
  if (!value) return null;

  const withProtocol = /^[a-z][a-z\d+\-.]*:\/\//i.test(value)
    ? value
    : `https://${value}`;

  try {
    const url = new URL(withProtocol);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    if (url.username || url.password) return null;
    if (!HOST_PATTERN.test(url.hostname)) return null;
    return url;
  } catch {
    return null;
  }
}

export function normalizeStoreUrl(value: string): string {
  const url = parseStoreUrl(value);
  if (!url) return value;
  return `${url.hostname}${url.pathname === "/" ? "" : url.pathname}`.replace(
    /\/+$/,
    "",
  );
}

export function validateWaitlist(values: WaitlistValues): WaitlistErrors {
  const errors: WaitlistErrors = {};

  if (!values.name) {
    errors.name = "Please add your name.";
  } else if (values.name.length < 2) {
    errors.name = "Your name needs at least two characters.";
  }

  if (!values.email) {
    errors.email = "Please add your work email.";
  } else if (!EMAIL_PATTERN.test(values.email)) {
    errors.email = "Enter a valid email address, like you@brand.com.";
  }

  if (!values.brand) {
    errors.brand = "Please add your brand name.";
  } else if (values.brand.length < 2) {
    errors.brand = "Your brand name needs at least two characters.";
  }

  if (!values.storeUrl) {
    errors.storeUrl = "Please add your Shopify store URL.";
  } else if (!parseStoreUrl(values.storeUrl)) {
    errors.storeUrl =
      "Enter a store URL like yourbrand.myshopify.com or yourbrand.com.";
  }

  return errors;
}

export const waitlistFieldIds: Record<WaitlistField, string> = {
  name: "waitlist-name",
  email: "waitlist-email",
  brand: "waitlist-brand",
  storeUrl: "waitlist-store",
};
