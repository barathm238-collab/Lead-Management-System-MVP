import mongoose from "mongoose"

const visitSchema = new mongoose.Schema(
  {
    leadId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Lead",
      required: true
    },

    propertyName: {
      type: String,
      required: true
    },

    visitDate: {
      type: Date,
      required: true
    },

    status: {
      type: String,
      enum: ["Scheduled", "Completed", "Cancelled"],
      default: "Scheduled"
    }

  },
  { timestamps: true }
)

export default mongoose.model("Visit", visitSchema)