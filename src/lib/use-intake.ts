"use client";
import { useRef } from "react";
export function useIntake() {
  const last = useRef({ body: "", submission: "" });
  return async (url: string, options: RequestInit) => {
    const body = String(options.body);
    if (body !== last.current.body) last.current = { body, submission: crypto.randomUUID() };
    try {
      const res = await fetch(url, {
        ...options,
        body: JSON.stringify({
          ...JSON.parse(body),
          submission: last.current.submission,
          language: document.documentElement.lang,
          campaign: new URLSearchParams(location.search).get("utm_campaign")?.slice(0, 160),
        }),
      });
      if (res.ok) last.current = { body: "", submission: "" };
      return res;
    } catch {
      return new Response(null, { status: 503 });
    }
  };
}
