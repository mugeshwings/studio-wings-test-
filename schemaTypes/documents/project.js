export default {
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    { name: "title", type: "string" },
    { name: "category", type: "string" },
    { name: "shortDescription", type: "text" },

    // 🔥 MEDIA FIELD (image OR video)
    {
      name: "media",
      title: "Project Media",
      type: "object",
      fields: [
        {
          name: "mediaType",
          title: "Media Type",
          type: "string",
          options: {
            list: [
              { title: "Image", value: "image" },
              { title: "Video", value: "video" }
            ],
            layout: "radio"
          }
        },
        {
          name: "image",
          type: "image",
          options: { hotspot: true },
          hidden: ({ parent }) => parent?.mediaType !== "image"
        },
        {
          name: "video",
          type: "file",
          options: { accept: "video/*" },
          hidden: ({ parent }) => parent?.mediaType !== "video"
        }
      ]
    },

    {
      name: "slug",
      type: "slug",
      options: { source: "title" }
    }
  ]
}