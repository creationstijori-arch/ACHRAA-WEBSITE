export const primaryNav = [
  { label: "New Arrivals", href: "/collections/new-arrivals" },
  { label: "Sarees", href: "/sarees" },
  { label: "Collections", href: "/collections" },
  { label: "Heritage", href: "/about" },
  { label: "Bridal", href: "/collections/bridal-dreams" },
  { label: "About ACHRAA", href: "/about" },
] as const;

export const primaryNavLeft = primaryNav.slice(0, 3);
export const primaryNavRight = primaryNav.slice(3);
