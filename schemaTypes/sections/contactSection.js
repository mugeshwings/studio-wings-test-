export default {
  name: "contactSection",
  title: "Contact Section",
  type: "object",
  fields: [
    {
      name: "title",
      title: "Section Title",
      type: "string"
    },

    // CONTACT PERSON
    {
      name: "contactPerson",
      title: "Contact Person",
      type: "object",
      fields: [
        {
          name: "name",
          title: "Name",
          type: "string"
        },
        {
          name: "email",
          title: "Email",
          type: "string"
        },
        {
          name: "role",
          title: "Role",
          type: "string"
        },
        {
          name: "image",
          title: "Image",
          type: "image",
          options: { hotspot: true }
        }
      ]
    },

    // FORM SECTION
    {
      name: "formHeading",
      title: "Form Heading",
      type: "string"
    },
    {
      name: "formDescription",
      title: "Form Description",
      type: "text"
    },

    // FAQ REFERENCE
    {
      name: "faqs",
      title: "FAQs",
      type: "array",
      of: [
        {
          type: "reference",
          to: [{ type: "faq" }]
        }
      ]
    }
  ]
}