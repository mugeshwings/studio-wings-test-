export default {
  name: "heroSection",
  title: "Hero Section",
  type: "object",
  fields: [
    { name: "smallLabel", title: "Small Label", type: "string" },
    { name: "heading", title: "Main Heading", type: "text" },
    { name: "subText", title: "Sub Text", type: "text" },
    {
      name: "video",
      title: "Hero Video",
      type: "file",
      options: {
        accept: "video/mp4"
      }
    }
  ]
}