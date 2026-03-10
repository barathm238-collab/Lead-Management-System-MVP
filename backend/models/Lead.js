import mongoose from "mongoose"

const leadSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },

    phone: {
      type: String,
      required: true
    },

    source: {
      type: String,
      enum: ["WhatsApp", "Website", "Phone", "Social Media", "Other"],
      default: "Website"
    },

    status: {
      type: String,
      enum: [
        "New Lead",
        "Contacted",
        "Requirement Collected",
        "Property Suggested",
        "Visit Scheduled",
        "Visit Completed",
        "Booked",
        "Lost"
      ],
      default: "New Lead"
    },

   assignedAgent: {
  type: String
   }
  },
  { timestamps: true },
  {  versionKey: false}
)

export default mongoose.model("Lead", leadSchema)