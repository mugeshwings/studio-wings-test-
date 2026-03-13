export default {
  name: "servicesSection",
  title: "Services Section",
  type: "object",
  fields: [
    { name: "introText", type: "text" },
    {
      name: "services",
      type: "array",
      of: [{ type: "serviceItem" }]
    }
  ]
}