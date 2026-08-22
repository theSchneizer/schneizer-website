function firstValidHttpUrl(values: Array<string | undefined>) {
  for (const value of values) {
    if (!value) {
      continue;
    }
    const candidate = value.startsWith("http") ? value : `https://${value}`;
    if (URL.canParse(candidate)) {
      return candidate;
    }
  }
  return "http://localhost:3000";
}

export function siteUrl() {
  return firstValidHttpUrl([
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
    process.env.VERCEL_URL,
  ]);
}
