import Visit from "../models/Visit.js"

export const createVisit = async (req, res) => {
  try {

    const { leadId, propertyName, visitDate } = req.body

    const visit = new Visit({
      leadId,
      propertyName,
      visitDate
    })

    const savedVisit = await visit.save()

    res.status(201).json(savedVisit)

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const getVisits = async (req, res) => {
  try {

    const visits = await Visit.find().populate("leadId")

    res.status(200).json(visits)

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}