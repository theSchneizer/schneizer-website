import { clips } from "@/lib/catalog";
import { corsHeaders, json } from "@/lib/http";

export function OPTIONS() {
  return new Response(null, { status: 204, headers: corsHeaders() });
}

export function GET() {
  return json({ clips }, { headers: corsHeaders() });
}
