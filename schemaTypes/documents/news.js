export default {
  name: "news",
  title: "News",
  type: "document",
  fields: [
    { name: "title", title: "News Title", type: "string" },
    { name: "heading", title: "Short Heading", type: "string" },
        { name: "band", title: "Band text", type: "string" },
    {
      name: "image",
      title: "News Image",
      type: "image",
      options: { hotspot: true }
    },
    { name: "description", title: "Description", type: "text" },
    { name: "publishedAt", title: "Published Date", type: "datetime" }
  ]
}