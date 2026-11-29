import { cases } from "@/content/cases";
import type { PagePath } from "./site";

/*
 * Индексируемые страницы (CLAUDE.md, раздел 11): главная, фазенда, каждый кейс,
 * политика. Страниц услуг нет — список на главной (решение заказчика 29.11.2026). Служебные (render-test, type-test, формы заявок без JS) — не в карте и noindex.
 * TODO(client-copy): страница «О нас» (раздел 11) — когда будут тексты.
 */
export function indexablePaths(): PagePath[] {
  return ["", "/fazenda", ...cases.map((c) => `/cases/${c.slug}` as const), "/privacy"];
}
