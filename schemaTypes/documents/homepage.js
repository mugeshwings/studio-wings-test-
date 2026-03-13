export default {
  name: "homePage",
  title: "Home Page",
  type: "document",
  fields: [
    { name: "hero", type: "heroSection" },
    { name: "statement", type: "statementSection" },
    { name: "projects", type: "projectsSection" },
    { name: "awards", type: "awardsSection" },
    { name: "services", type: "servicesSection" },
    { name: "trust", type: "trustSection" },

    // MUST MATCH EXACT NAME
    { name: "testimonials", type: "testimonialsSection" },

    { name: "industries", type: "industriesSection" },
    { name: "cta", type: "ctaSection" },
    { name: "news", type: "newsSection" }
  ]
}