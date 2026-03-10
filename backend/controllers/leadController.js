import Lead from "../models/Lead.js"
import Agent from "../models/Agent.js"

let currentAgentIndex = 0

export const createLead = async (req, res) => {
  try {

    const { name, phone, source } = req.body

    const agents = await Agent.find()

    if (agents.length === 0) {
      return res.status(400).json({ message: "No agents available" })
    }

    const assignedAgent = agents[currentAgentIndex].name

    currentAgentIndex = (currentAgentIndex + 1) % agents.length

    const newLead = new Lead({
      name,
      phone,
      source,
      assignedAgent
    })

    const savedLead = await newLead.save()

    res.status(201).json(savedLead)

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
 
export const getLeads = async (req, res) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 })

    res.status(200).json(leads)

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const updateLeadStatus = async (req, res) => {
  try {

    const { id } = req.params
    const { status } = req.body

    const updatedLead = await Lead.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    )

    if (!updatedLead) {
      return res.status(404).json({ message: "Lead not found" })
    }

    res.status(200).json(updatedLead)

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}