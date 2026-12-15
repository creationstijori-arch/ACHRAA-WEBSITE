export const primaryNav = [
  { label: "New Arrivals", href: "/collections/new-arrivals" },
  { label: "Sarees", href: "/sarees" },
  { label: "Collections", href: "/collections" },
  { label: "Bridal", href: "/collections/bridal-dreams" },
  { label: "Heritage", href: "/heritage" },
  { label: "Privilege", href: "/privilege" },
  { label: "About ACHRAA", href: "/about" },
] as const;

/** Balanced desktop split — Privilege stays next to About ACHRAA without crowding. */
export const primaryNavLeft = primaryNav.slice(0, 4);
export const primaryNavRight = primaryNav.slice(4);
