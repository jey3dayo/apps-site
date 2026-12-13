/** ビルド時の PUBLIC_SITE_ORIGIN が本番 origin と一致するときだけ index を許可する。 */
export const INDEXABLE_SITE_ORIGIN = "https://jey3dayo.net";

export function shouldNoindex(siteOrigin: string): boolean {
  return siteOrigin !== INDEXABLE_SITE_ORIGIN;
}
