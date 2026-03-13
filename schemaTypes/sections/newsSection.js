export default {
  name: "newsSection",
  title: "News Section",
  type: "object",
  fields: [
    {
      name: "sectionTitle",
      title: "Section Title",
      type: "string"
    },
    {
      name: "sectionHeading",
      title: "Section Heading",
      type: "string"
    },
    {
      name: "newsItems",
      title: "News Items",
      type: "array",
      of: [
        {
          type: "reference",
          to: [{ type: "news" }]
        }
      ]
    }
  ]
}