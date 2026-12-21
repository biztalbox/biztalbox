// Server-only: never import this from a "use client" file.
// CALENDLY_TOKEN must not use the NEXT_PUBLIC_ prefix.

const isCalendlyUrl = (url: unknown): url is string =>
  typeof url === "string" && url.startsWith("https://calendly.com/");

export async function getSchedulingUrl(): Promise<string | null> {
  // Optional: a specific event link overrides the token lookup.
  if (isCalendlyUrl(process.env.CALENDLY_URL)) return process.env.CALENDLY_URL;

  const token = process.env.CALENDLY_TOKEN;
  if (!token) return null;

  try {
    const res = await fetch("https://api.calendly.com/users/me", {
      headers: { Authorization: `Bearer ${token}` },
      next: { revalidate: 3600 },
    });
    if (!res.ok) {
      console.error(`Calendly API error: ${res.status}`);
      return null;
    }
    const url = (await res.json())?.resource?.scheduling_url;
    return isCalendlyUrl(url) ? url : null;
  } catch (error) {
    console.error("Calendly request failed", error);
    return null;
  }
}
