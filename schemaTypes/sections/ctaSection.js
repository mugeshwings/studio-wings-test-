export default {
  name: "ctaSection",
  title: "CTA Section",
  type: "object",
  fields: [
    { name: "heading", type: "string" },
    { name: "subText", type: "text" },
    { name: "description", type: "text" },
    { name: "buttonText", type: "string" },
    { name: "buttonLink", type: "string" },
    {
      name: "backgroundImage",
      type: "image",
      options: { hotspot: true }
    }
  ]
}