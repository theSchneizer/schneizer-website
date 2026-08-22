import { money, programs } from "@/lib/catalog";
import { corsHeaders, json } from "@/lib/http";

export function OPTIONS() {
  return new Response(null, { status: 204, headers: corsHeaders() });
}

export function GET() {
  return json(
    {
      programs: programs().map((program) => ({
        slug: program.slug,
        name: program.name,
        price: money(program.priceCents),
        tag: program.tag,
        details: program.details,
      })),
    },
    { headers: corsHeaders() },
  );
}
