import { Href } from "expo-router";

export const ROUTES = {
  HOME: "/", // /(tabs)/index
  SCAN: "/scan",
  ALIMENTO: "/alimento",
  CATEGORIA: "/categorias/[nombre]",
  MARCA: "/marcas/[nombre]",
  ETIQUETA: "/etiquetas/[nombre]",
  FICHA: "/ficha/[id]",
} as const;

// Este tipo se construye tomando el objeto ROUTES, obteniendo sus claves con `keyof`
// y luego usando esas claves para formar la union de todos sus valores literales.
export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];
type RouteParams = Record<string, string | number | boolean | undefined>;

export const buildRoute = (route: AppRoute, params?: RouteParams): Href => {
  if (!params) {
    return route as Href;
  }

  return {
    pathname: route,
    params,
  } as Href;
};

export function fichaShowRoute(id: number) {
  return buildRoute(ROUTES.FICHA, { id: id.toString() });
}
