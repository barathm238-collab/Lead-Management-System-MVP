import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import connectDB from "./config/db.js"
import leadRoutes from "./routes/leadRoutes.js"
import agentRoutes from "./routes/agentRoutes.js"
import visitRoutes from "./routes/visitRoutes.js"
import dashboardRoutes from "./routes/dashboardRoutes.js"

dotenv.config()

connectDB()

const app = express()

app.use(cors())
app.use(express.json())
app.use("/api/leads", leadRoutes)
app.use("/api/agents", agentRoutes)
app.use("/api/visits", visitRoutes)
app.use("/api/dashboard", dashboardRoutes)

app.get("/", (req, res) => {
  res.send("CRM API running ")
})

const PORT = process.env.PORT || 3008

app.listen(PORT, () => {
  console.log("Server running on port " + PORT)
})