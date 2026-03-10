import express from "express"
import { createVisit, getVisits } from "../controllers/visitController.js"

const router = express.Router()

router.post("/", createVisit)
router.get("/", getVisits)

export default router