export default {
  name: "statementSection",
  title: "Statement Section",
  type: "object",
  fields: [
    {
      name: "largeText",
      title: "Large Text",
      type: "array",
      of: [
        {
          type: "block",
          of: [
            {
              type: "image",
              options: { hotspot: true }
            }
          ]
        }
      ]
    }
  ]
}