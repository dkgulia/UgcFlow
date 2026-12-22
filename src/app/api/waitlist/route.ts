import { NextResponse } from "next/server";
import {
  normalizeStoreUrl,
  normalizeWaitlistInput,
  validateWaitlist,
} from "@/lib/waitlist";

const NO_STORE_HEADERS = { "Cache-Control": "no-store" };

function json(
  body: Record<string, unknown>,
  status = 200,
): NextResponse<Record<string, unknown>> {
  return NextResponse.json(body, { status, headers: NO_STORE_HEADERS });
}

export async function POST(request: Request) {
  if (Number(request.headers.get("content-length") ?? 0) > 12_000) {
    return json(
      { ok: false, code: "PAYLOAD_TOO_LARGE", message: "That request was too large." },
      413,
    );
  }

  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return json(
      {
        ok: false,
        code: "INVALID_JSON",
        message: "We couldn't read that request. Please try again.",
      },
      400,
    );
  }

  const values = normalizeWaitlistInput(payload);

  // Honeypot: accept quietly so bots don't learn what tripped them.
  if (values.website) {
    return json({ ok: true });
  }

  const errors = validateWaitlist(values);
  if (Object.keys(errors).length > 0) {
    return json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Please check the highlighted fields and try again.",
        errors,
      },
      422,
    );
  }

  const endpoint = process.env.WAITLIST_WEBHOOK_URL;

  if (!endpoint) {
    return json(
      {
        ok: false,
        code: "NOT_CONFIGURED",
        message:
          "The waitlist isn't connected in this preview yet. Email hello@ugcflow.in and we'll add you manually.",
      },
      503,
    );
  }

  let webhookUrl: URL;
  try {
    webhookUrl = new URL(endpoint);
  } catch {
    return json(
      {
        ok: false,
        code: "MISCONFIGURED",
        message:
          "The waitlist is temporarily unavailable. Please email hello@ugcflow.in.",
      },
      503,
    );
  }

  if (webhookUrl.protocol !== "https:" && process.env.NODE_ENV === "production") {
    return json(
      {
        ok: false,
        code: "MISCONFIGURED",
        message:
          "The waitlist is temporarily unavailable. Please email hello@ugcflow.in.",
      },
      503,
    );
  }

  const token = process.env.WAITLIST_WEBHOOK_TOKEN;

  try {
    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({
        name: values.name,
        email: values.email,
        brand: values.brand,
        storeUrl: normalizeStoreUrl(values.storeUrl),
        source: "ugcflow-marketing",
        submittedAt: new Date().toISOString(),
        ...(token ? { token } : {}),
      }),
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });

    let accepted = upstream.ok;

    if (accepted) {
      const contentType = upstream.headers.get("content-type") ?? "";
      if (contentType.includes("application/json")) {
        const result = (await upstream
          .json()
          .catch(() => null)) as { ok?: unknown } | null;
        if (result?.ok === false) {
          accepted = false;
        }
      }
    }

    if (!accepted) {
      return json(
        {
          ok: false,
          code: "UPSTREAM_ERROR",
          message:
            "We couldn't add you just now. Please try again, or email hello@ugcflow.in.",
        },
        502,
      );
    }

    return json({
      ok: true,
      message:
        "You're on the list. We'll be in touch when early access opens for your brand.",
    });
  } catch {
    return json(
      {
        ok: false,
        code: "UPSTREAM_ERROR",
        message:
          "We couldn't reach the waitlist just now. Please try again, or email hello@ugcflow.in.",
      },
      502,
    );
  }
}
