import mongoose from "mongoose"

const agentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  }
})

export default mongoose.model("Agent", agentSchema)