import site from "@/data/site.json";
import products from "@/data/products.json";
import collections from "@/data/collections.json";
import articles from "@/data/articles.json";

export { site, products, collections, articles };
export type Product = (typeof products)[number];
export type Article = (typeof articles)[number];

export const vnd = (n: number) => n.toLocaleString("vi-VN") + "₫";
export const byHandles = (hs: string[]) => hs.map((h) => products.find((p) => p.handle === h)).filter((p): p is Product => !!p);
export const findProduct = (h: string) => products.find((p) => p.handle === h);
export const findArticle = (s: string) => articles.find((a) => a.slug === s);
export const findCollection = (h: string) => collections.find((c) => c.handle === h);
