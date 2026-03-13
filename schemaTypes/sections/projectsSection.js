export default {
  name: "projectsSection",
  title: "Projects Section",
  type: "object",
  fields: [
    { name: "sectionTitle", type: "string" },
     { name: "description", type: "text" },
    {
      name: "projects",
      type: "array",
      of: [{ type: "reference", to: [{ type: "project" }] }]
    }
  ]
}