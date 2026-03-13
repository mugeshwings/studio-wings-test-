export default {
  name: "testimonial",
  title: "Testimonial",
  type: "document",
  fields: [
    { name: "name", title: "Client Name", type: "string" },
    { name: "designation", title: "Designation", type: "string" },
    { name: "photo", title: "Photo", type: "image", options: { hotspot: true } },
    { name: "message", title: "Message", type: "text" },
    { name: "rating", title: "Rating", type: "number" }
  ]
} 