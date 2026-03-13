export default {
  name: "industriesSection",
  title: "Industries Section",
  type: "object",
  fields: [
    { name: "heading", type: "string" },
    {
      name: "industries",
      type: "array",
      of: [{ type: "string" }]
    }
  ]
}