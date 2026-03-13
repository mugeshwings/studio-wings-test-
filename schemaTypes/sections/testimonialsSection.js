export default {
  name: "testimonialsSection",
  title: "Testimonials Section",
  type: "object",
  fields: [
    {
      name: "heading",
      title: "Heading",
      type: "string"
    },
    {
      name: "subheading",
      title: "Subheading",
      type: "string"
    },
    {
      name: "testimonials",
      title: "Testimonials",
      type: "array",
      of: [
        {
          type: "reference",
          to: [{ type: "testimonial" }]
        }
      ]
    }
  ]
}