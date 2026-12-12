export const ABOUT_SECTIONS = {
  introduction: {
    label: "Company Overview",
    fields: { heading: "heading", description: "description", image: "main image", highlights: "highlights" },
  },
  "vision-mission": {
    label: "Vision & Mission",
    fields: { heading: "heading", "vision.description": "vision description", "vision.image": "vision image", "mission.description": "mission description", "mission.image": "mission image" },
  },
  founder: {
    label: "Founder",
    fields: { name: "founder name", designation: "designation", biography: "biography", image: "founder portrait" },
  },
  strengths: {
    label: "Expertise",
    fields: { heading: "heading", description: "description", items: "expertise cards" },
  },
  cta: {
    label: "About CTA",
    fields: { heading: "heading", description: "description", backgroundImage: "background image", buttons: "CTA buttons" },
  },
};

export const ABOUT_HERO = {
  fields: { heading: "banner heading", subheading: "banner description", image: "banner image", buttons: "banner buttons" },
};
