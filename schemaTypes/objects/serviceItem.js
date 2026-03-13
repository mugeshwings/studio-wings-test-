export default {
  name: "serviceItem",
  title: "Service Item",
  type: "object",
  fields: [
    { name: "title", type: "string" },
    { name: "description", type: "text" },
    {
      name: "capabilities",
      type: "array",
      of: [{ type: "string" }]
    },
    {
      name: "previewImages",
      type: "array",
      of: [{ type: "image" }]
    }
  ]
}