    import {defineType, defineField} from "sanity";

export default defineType({
  name: "insightsSection",
  title: "Insights Page Header",
  type: "document",
  fields: [

    defineField({
      name: "title",
      title: "Page Title",
      type: "string",
      initialValue: "Insights"
    }),

    defineField({
      name: "description",
      title: "Page Description",
      type: "text",
      rows: 4
    })

  ]
});