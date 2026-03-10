import Lead from "../models/Lead.js"
import Visit from "../models/Visit.js"

export const getDashboardData = async (req, res) => {
  try {

    const totalLeads = await Lead.countDocuments()

    const leadsByStatus = await Lead.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 }
        }
      }
    ])

    const totalVisits = await Visit.countDocuments()

    const today = new Date()
    today.setHours(0,0,0,0)

    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    const visitsToday = await Visit.countDocuments({
      visitDate: {
        $gte: today,
        $lt: tomorrow
      }
    })

   const agentWorkload = await Lead.aggregate([
  { $match: { assignedAgent: { $ne: null } } },
  {
    $group: {
      _id: "$assignedAgent",
      leads: { $sum: 1 }
    }
  }
])

    res.status(200).json({
      totalLeads,
      leadsByStatus,
      totalVisits,
      visitsToday,
      agentWorkload
    })

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}