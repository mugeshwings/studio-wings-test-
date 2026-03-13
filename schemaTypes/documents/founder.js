export default {
  name: "founder",
  title: "Founder",
  type: "document",
  fields: [
    { name: "name", type: "string" },
    { name: "role", type: "string" },
    {
      name: "photo",
      type: "image",
      options: { hotspot: true }
    },
    { name: "testimonial", type: "text" }
  ]
}
