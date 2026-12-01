export const developmentCategories = ["commercial", "residential"] as const;
export type DevelopmentCategory = (typeof developmentCategories)[number];

export const developmentCategoryLabels = {
  commercial: "Commercial",
  residential: "Residential",
} satisfies Record<DevelopmentCategory, string>;

type Development = {
  slug: string;
  name: string;
  category: DevelopmentCategory;
  locality?: string;
};

export const developments: Development[] = [
  { slug: "srijan-intellia-business-park", name: "Srijan Intellia Business Park", category: "commercial" },
  { slug: "keventer-one", name: "Keventer One", category: "commercial" },
  { slug: "merlin-da-summit", name: "Merlin DA Summit", category: "commercial" },
  { slug: "emami-business-bay", name: "Emami Business Bay", category: "commercial" },
  { slug: "candor-techspace-baytown", name: "Candor Techspace Baytown", category: "commercial" },
  { slug: "sugam-niva", name: "Sugam Niva", category: "residential", locality: "New Alipore" },
  { slug: "mirania-evara", name: "Mirania Evara", category: "residential", locality: "EM Bypass" },
  { slug: "utpalaa", name: "Utpalaa by Ambuja Neotia", category: "residential", locality: "Ruby Crossing" },
  { slug: "jeevika-waterside", name: "Jeevika Waterside", category: "residential", locality: "Lake Town" },
  { slug: "orbit-lumiere", name: "Orbit Lumiere", category: "residential", locality: "New Town" },
];
