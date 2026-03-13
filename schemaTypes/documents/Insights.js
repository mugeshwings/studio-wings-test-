import {defineType, defineField} from "sanity";

export default defineType({
  name: "insight",
  title: "Insight",
  type: "document",
  fields: [

    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: Rule => Rule.required()
    }),

    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title" },
      validation: Rule => Rule.required()
    }),

    defineField({
      name: "featuredImage",
      title: "Featured Image",
      type: "image",
      options: { hotspot: true }
    }),

    defineField({
      name: "excerpt",
      title: "Short Description",
      type: "text",
      rows: 3
    }),

    defineField({
      name: "readingTime",
      title: "Reading Time",
      type: "string",
      description: "Example: 5 min read"
    }),

    defineField({
      name: "content",
      title: "Content",
      type: "array",
      of: [
        {type: "block"},
        {type: "image"}
      ]
    }),

    defineField({
      name: "publishedDate",
      title: "Published Date",
      type: "datetime"
    })

  ]
});