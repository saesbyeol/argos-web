/**
 * Spacer that matches the fixed Nav height. Render at the top of any page
 * that does NOT have a full-bleed hero — it pushes the page content below
 * the nav so it isn't hidden behind it. The homepage skips this so its
 * hero photo extends up under the translucent nav.
 */
export function NavOffset() {
  return <div className="h-16 md:h-[72px]" aria-hidden="true" />;
}
