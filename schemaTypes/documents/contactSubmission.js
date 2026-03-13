export default {
  name: "contactSubmission",
  title: "Contact Submissions",
  type: "document",

  fields: [
    {
      name: "service",
      title: "Service",
      type: "string"
    },
    {
      name: "firstName",
      title: "First Name",
      type: "string"
    },
    {
      name: "lastName",
      title: "Last Name",
      type: "string"
    },
    {
      name: "email",
      title: "Email",
      type: "string"
    },
    {
      name: "phone",
      title: "Phone Number",
      type: "string"
    },
    {
      name: "company",
      title: "Company",
      type: "string"
    },
    {
      name: "role",
      title: "Role",
      type: "string"
    },
    {
      name: "location",
      title: "Location",
      type: "string"
    },
    {
      name: "message",
      title: "Project Details",
      type: "text"
    },
    {
      name: "submittedAt",
      title: "Submitted At",
      type: "datetime"
    }
  ],

  // ⭐ PREVIEW (This makes entries look clean in Sanity dashboard)
  preview: {
    select: {
      title: "firstName",
      subtitle: "email"
    },
    prepare({ title, subtitle }) {
      return {
        title: title ? `${title}` : "New Submission",
        subtitle: subtitle
      }
    }
  }
}