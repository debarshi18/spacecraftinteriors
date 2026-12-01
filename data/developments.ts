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
  planning: { heading: string; paragraphs: [string, string] };
};

export const developments: Development[] = [
  {
    slug: "srijan-intellia-business-park",
    name: "Srijan Intellia Business Park",
    category: "commercial",
    planning: {
      heading: "Planning headcount and workspace capacity",
      paragraphs: [
        "Start with the number of people who need a desk on a typical day and the teams that need to sit near each other. Map the path from arrival to workstations, meeting rooms and shared facilities before choosing a desk layout.",
        "Test the layout against a busy day. Leave room for people to move around occupied chairs, and identify where teams can add seats without losing meeting or storage space.",
      ],
    },
  },
  {
    slug: "keventer-one",
    name: "Keventer One",
    category: "commercial",
    planning: {
      heading: "Designing the visitor experience",
      paragraphs: [
        "If clients visit regularly, sketch the journey from arrival to reception, waiting and meeting rooms. Place public-facing spaces so visitors can reach them without passing through work areas that need privacy.",
        "Use the meeting schedule to decide how many rooms you need and where to put them. Consider speech privacy, space for video calls and a convenient place for coats or presentation equipment.",
      ],
    },
  },
  {
    slug: "merlin-da-summit",
    name: "Merlin DA Summit",
    category: "commercial",
    planning: {
      heading: "Balancing collaboration and focused work",
      paragraphs: [
        "List the activities that generate noise, such as team discussions and video calls, alongside work that needs concentration. Use that activity map to decide where open collaboration areas, quiet desks and enclosed rooms should go.",
        "Plan the acoustic treatment with the layout. Door locations, partition construction and the gaps around services matter alongside softer finishes and furniture.",
      ],
    },
  },
  {
    slug: "emami-business-bay",
    name: "Emami Business Bay",
    category: "commercial",
    planning: {
      heading: "Coordinating lighting, power and data",
      paragraphs: [
        "Mark where staff use screens, take calls and hold presentations. Use those positions to plan lighting, control zones, sockets and data points while the furniture and ceiling layouts can still be adjusted.",
        "Review screen glare and maintenance access before fixing the lighting layout. Ask building management which approvals and existing services affect the proposed fit-out.",
      ],
    },
  },
  {
    slug: "candor-techspace-baytown",
    name: "Candor Techspace Baytown",
    category: "commercial",
    planning: {
      heading: "Planning an office fit-out in phases",
      paragraphs: [
        "Agree on the earliest dates each team needs to use the space, then work back through approvals, procurement, installation and commissioning. Sequence services and finishes so later trades can reach the areas they need.",
        "Check access for deliveries, available working hours and the lead times for furniture and specialist items. A phased handover needs a clear list of what must work before each area opens.",
      ],
    },
  },
  {
    slug: "sugam-niva",
    name: "Sugam Niva",
    category: "residential",
    locality: "New Alipore",
    planning: {
      heading: "Making room for everyday storage",
      paragraphs: [
        "Start with what the household needs to store near the entrance, in bedrooms and in shared rooms. Sketch the routes people take through the home before setting cabinet depths or choosing large furniture.",
        "Check wardrobe door clearance, bed access and the space around dining chairs on a measured plan. Keep frequently used items within easy reach and set aside separate space for occasional items.",
      ],
    },
  },
  {
    slug: "mirania-evara",
    name: "Mirania Evara",
    category: "residential",
    locality: "EM Bypass",
    planning: {
      heading: "Planning a kitchen around daily routines",
      paragraphs: [
        "Map how groceries move from the entrance to the refrigerator and pantry, then how food moves through preparation, cooking and cleanup. Plan appliance openings and worktop space around the people who use the kitchen.",
        "Confirm ventilation, plumbing and electrical capacity before ordering cabinetry. A measured layout can reveal conflicts between appliance doors, drawers and passageways.",
      ],
    },
  },
  {
    slug: "utpalaa",
    name: "Utpalaa by Ambuja Neotia",
    category: "residential",
    locality: "Ruby Crossing",
    planning: {
      heading: "Lighting a home for different activities",
      paragraphs: [
        "List where household members read, cook, work and unwind. Plan ambient light for circulation, task lighting for work surfaces and separate controls for areas that need a softer evening setting.",
        "Review finish samples under the lighting you intend to use. Check switch positions near entrances and beds, and keep access to fittings that will need maintenance.",
      ],
    },
  },
  {
    slug: "jeevika-waterside",
    name: "Jeevika Waterside",
    category: "residential",
    locality: "Lake Town",
    planning: {
      heading: "Choosing finishes for everyday upkeep",
      paragraphs: [
        "Compare flooring and surfaces by how they will be cleaned, repaired and used each day. Entryways, kitchens and bathrooms have different needs from bedrooms and living spaces.",
        "Test samples in the room where they will be installed. For wet areas, check slip resistance and confirm the condition of the substrate and waterproofing before finalising finishes.",
      ],
    },
  },
  {
    slug: "orbit-lumiere",
    name: "Orbit Lumiere",
    category: "residential",
    locality: "New Town",
    planning: {
      heading: "Making a room work for more than one purpose",
      paragraphs: [
        "Choose which activity takes priority in a shared room, then plan how the space switches between work, guests and everyday use. Measure the clear space needed when a sofa bed, desk chair or storage door is open.",
        "Put power and lighting where each activity happens. Use storage that keeps work equipment accessible during the day and easy to put away when the room is used for something else.",
      ],
    },
  },
];
