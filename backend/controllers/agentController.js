import Agent from "../models/Agent.js"

export const createAgent = async (req, res) => {
  try {

    const { name } = req.body

    const agent = new Agent({ name })

    const savedAgent = await agent.save()

    res.status(201).json(savedAgent)

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const getAgents = async (req, res) => {
  try {

    const agents = await Agent.find()

    res.status(200).json(agents)

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}