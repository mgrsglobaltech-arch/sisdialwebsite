/** The map, the city list and the estimator share one selected city through this window event. */
export const CITY_EVENT = "sisdial:city";
export type CityEventDetail = { slug: string; from: string };
export const selectCity = (slug: string, from: string) =>
  window.dispatchEvent(new CustomEvent<CityEventDetail>(CITY_EVENT, { detail: { slug, from } }));
export function onCity(fn: (d: CityEventDetail) => void) {
  const h = (e: Event) => fn((e as CustomEvent<CityEventDetail>).detail);
  window.addEventListener(CITY_EVENT, h);
  return () => window.removeEventListener(CITY_EVENT, h);
}
