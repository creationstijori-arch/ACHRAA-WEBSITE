export const primaryNav = [
  { label: "New Arrivals", href: "/collections/new-arrivals" },
  { label: "Sarees", href: "/sarees" },
  { label: "Collections", href: "/collections" },
  { label: "Bridal", href: "/collections/bridal-dreams" },
  { label: "Bulk Order", href: "/bulk-order" },
  { label: "Heritage", href: "/heritage" },
  { label: "Privilege", href: "/privilege" },
  { label: "About ACHRAA", href: "/about" },
] as const;

/** Balanced desktop split — Bulk Order sits with shop links; Privilege stays with About. */
export const primaryNavLeft = primaryNav.slice(0, 5);
export const primaryNavRight = primaryNav.slice(5);
