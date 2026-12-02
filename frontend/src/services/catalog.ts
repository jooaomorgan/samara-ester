import { categories, products } from "../data/example-catalog";
import { exampleOrders, exampleShippingRules } from "../data/example-admin";
import { applyFilters, buildFacets, sortProducts } from "../lib/filters";
import type { CatalogFilters, Category, CategorySlug, Facets, Order, Product, ShippingRule } from "../types/catalog";

/*
 * Camada de dados única da loja. Hoje lê os dados de exemplo em memória;
 * na Fase 2 cada função passa a chamar o backend sem mudar as telas.
 */
const delay = <T,>(value: T): Promise<T> => Promise.resolve(value);

const complementaryCategoryOrder: Record<CategorySlug, CategorySlug[]> = {
  roupas: ["acessorios", "maquiagem", "cosmeticos", "calcados"],
  acessorios: ["roupas", "maquiagem", "cosmeticos", "calcados"],
  maquiagem: ["cosmeticos", "acessorios", "roupas", "calcados"],
  cosmeticos: ["maquiagem", "acessorios", "roupas", "calcados"],
  calcados: ["roupas", "acessorios", "maquiagem", "cosmeticos"],
};

function isGenderCompatible(target: Product, candidate: Product): boolean {
  if (!target.gender || target.gender === "unissex") return true;
  if (!candidate.gender || candidate.gender === "unissex") return true;
  return candidate.gender === target.gender;
}

function curateLook(product: Product, limit = 4): Product[] {
  const pool = products.filter((p) => p.id !== product.id);
  const picked: Product[] = [];
  const usedIds = new Set<string>();

  const pushUnique = (item: Product | undefined) => {
    if (!item || usedIds.has(item.id) || picked.length >= limit) return;
    usedIds.add(item.id);
    picked.push(item);
  };

  // Até 2 combinações diretas da mesma categoria (respeitando gênero quando aplicável)
  pool
    .filter((p) => p.category === product.category && isGenderCompatible(product, p))
    .slice(0, Math.min(2, limit))
    .forEach(pushUnique);

  // Curadoria "Complete o look" com peças de categorias complementares
  for (const cat of complementaryCategoryOrder[product.category]) {
    if (picked.length >= limit) break;
    const match = pool.find((p) => p.category === cat && !usedIds.has(p.id) && isGenderCompatible(product, p));
    pushUnique(match);
  }

  // Preenchimento residual com peças da mesma categoria ou catálogo geral caso faltem itens
  for (const p of pool) {
    if (picked.length >= limit) break;
    pushUnique(p);
  }

  return picked.slice(0, limit);
}

export const catalogService = {
  listCategories: (): Promise<Category[]> => delay(categories),
  getCategory: (slug: string): Promise<Category | undefined> => delay(categories.find((c) => c.slug === slug)),
  listProducts: (filters: CatalogFilters = {}): Promise<Product[]> => delay(applyFilters(products, filters)),
  getProduct: (slug: string): Promise<Product | undefined> => delay(products.find((p) => p.slug === slug)),
  getProductById: (id: string): Promise<Product | undefined> => delay(products.find((p) => p.id === id)),
  listNewArrivals: (limit = 8): Promise<Product[]> => delay(sortProducts(products, "novidades").slice(0, limit)),
  listRelated: (product: Product, limit = 4): Promise<Product[]> => delay(curateLook(product, limit)),
  getFacets: (category?: CategorySlug): Promise<Facets> =>
    delay(buildFacets(category ? products.filter((p) => p.category === category) : products)),
  resolveMany: (ids: string[]): Promise<Product[]> => delay(products.filter((p) => ids.includes(p.id))),
};

export const adminService = {
  listProducts: (): Promise<Product[]> => delay(products),
  listOrders: (): Promise<Order[]> => delay(exampleOrders),
  listShippingRules: (): Promise<ShippingRule[]> => delay(exampleShippingRules),
};

export const isValidCategory = (slug: string | undefined): slug is CategorySlug =>
  categories.some((c) => c.slug === slug);