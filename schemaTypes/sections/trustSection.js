export default {
  name: "trustSection",
  title: "Trust Section",
  type: "object",
  fields: [
    { name: "heading", type: "string" },
    {
      name: "founders",
      type: "array",
      of: [{ type: "reference", to: [{ type: "founder" }] }]
    }
  ]
}