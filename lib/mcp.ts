import { brand } from "@/lib/brand";
import { getProduct, money, products } from "@/lib/catalog";
import { addLead } from "@/lib/store";
import { agentLeadSchema } from "@/lib/validation";

type Json = Record<string, unknown>;

type Tool = {
  name: string;
  description: string;
  inputSchema: Json;
  write?: boolean;
  run: (args: Record<string, unknown>) => Promise<unknown> | unknown;
};

const tools: Tool[] = [
  {
    name: "get_brand",
    description: "Official Schneizer brand profile, voice, and socials.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    run: () => ({
      name: brand.name,
      handle: brand.handle,
      tagline: brand.tagline,
      oneLiner: brand.oneLiner,
      mission: brand.mission,
      socials: brand.socials,
      emails: { fans: brand.email, brands: brand.collabEmail },
    }),
  },
  {
    name: "list_products",
    description: "List shop products with prices.",
    inputSchema: {
      type: "object",
      properties: {
        kind: { type: "string", enum: ["apparel", "sauce", "all"] },
      },
      additionalProperties: false,
    },
    run: (args) => {
      const kind = args.kind === "apparel" || args.kind === "sauce" ? args.kind : "all";
      return products
        .filter((product) => kind === "all" || product.kind === kind)
        .map((product) => ({
          slug: product.slug,
          name: product.name,
          kind: product.kind,
          price: money(product.priceCents),
          tag: product.tag,
          blurb: product.blurb,
          image: product.image,
          inStock: product.inStock,
          url: `/shop/${product.slug}`,
        }));
    },
  },
  {
    name: "get_product",
    description: "Get one product by slug.",
    inputSchema: {
      type: "object",
      properties: { slug: { type: "string" } },
      required: ["slug"],
      additionalProperties: false,
    },
    run: (args) => {
      const slug = typeof args.slug === "string" ? args.slug : "";
      const product = getProduct(slug);
      if (!product) {
        return { error: "not_found" };
      }
      return { ...product, price: money(product.priceCents) };
    },
  },
  {
    name: "get_media_kit",
    description: "Brand partnership facts, formats, and contact.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    run: () => mediaKit(),
  },
  {
    name: "submit_fan_lead",
    description: "Add a fan email to the Inner Circle. Requires agent API key.",
    write: true,
    inputSchema: {
      type: "object",
      properties: {
        email: { type: "string" },
        source: { type: "string", enum: ["inner-circle", "shop", "landing", "groqbot", "agent"] },
        name: { type: "string" },
      },
      required: ["email", "source"],
      additionalProperties: false,
    },
    run: async (args) => {
      const parsed = agentLeadSchema.safeParse(args);
      if (!parsed.success) {
        return { error: "invalid_lead" };
      }
      const result = await addLead(parsed.data);
      return { ok: true, created: result.created, id: result.lead.id };
    },
  },
];

export function mediaKit() {
  return {
    creator: brand.name,
    niche: "Bodybuilding, gym humor, merch",
    formats: ["TikTok", "Reels", "Shorts", "Site drops"],
    offers: ["Merch collabs", "Sauce drops", "Site homepage takeovers"],
    contact: brand.collabEmail,
    shop: products.map((product) => product.slug),
    socials: brand.socials,
  };
}

export function toolList() {
  return tools.map((tool) => ({
    name: tool.name,
    description: tool.description,
    inputSchema: tool.inputSchema,
  }));
}

export async function callTool(
  name: string,
  args: Record<string, unknown>,
  options: { allowWrite: boolean },
) {
  const tool = tools.find((item) => item.name === name);
  if (!tool) {
    return { error: "unknown_tool" };
  }
  if (tool.write && !options.allowWrite) {
    return { error: "agent_key_required" };
  }
  return tool.run(args);
}

export function resources() {
  return [
    { uri: "schneizer://brand", name: "Brand profile", mimeType: "application/json" },
    { uri: "schneizer://media-kit", name: "Media kit", mimeType: "application/json" },
    { uri: "schneizer://catalog", name: "Full catalog", mimeType: "application/json" },
  ];
}

export function readResource(uri: string) {
  if (uri === "schneizer://brand") {
    return brand;
  }
  if (uri === "schneizer://media-kit") {
    return mediaKit();
  }
  if (uri === "schneizer://catalog") {
    return { products };
  }
  return null;
}
