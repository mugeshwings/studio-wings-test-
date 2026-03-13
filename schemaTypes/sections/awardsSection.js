export default {
  name: "awardsSection",
  title: "Awards Section",
  type: "object",
  fields: [
    { name: "heading", type: "string" },
    { name: "description", type: "text" },
    {
      name: "awardImage",
      type: "image",
      options: { hotspot: true }
    }
  ]
}
