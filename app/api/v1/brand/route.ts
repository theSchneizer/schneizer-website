import { brand } from "@/lib/brand";
import { corsHeaders, json } from "@/lib/http";

export function OPTIONS() {
  return new Response(null, { status: 204, headers: corsHeaders() });
}

export function GET() {
  return json(
    {
      name: brand.name,
      handle: brand.handle,
      short: brand.short,
      tagline: brand.tagline,
      oneLiner: brand.oneLiner,
      mission: brand.mission,
      socials: brand.socials,
      contact: { fans: brand.email, brands: brand.collabEmail },
    },
    { headers: corsHeaders() },
  );
}
