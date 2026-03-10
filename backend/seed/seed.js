import mongoose from "mongoose";
import Lead from "../models/Lead.js";
import Visit from "../models/Visit.js";

mongoose.connect("mongodb://127.0.0.1:27017/crm");

async function seed(){

  await Lead.deleteMany();
  await Visit.deleteMany();

  const leads = await Lead.insertMany([
    {
      name: "Rahul Sharma",
      phone: "9876543210",
      source: "Website",
      status: "New Lead",
      agent: "Agent A"
    },
    {
      name: "Priya Singh",
      phone: "9876543211",
      source: "Instagram",
      status: "Contacted",
      agent: "Agent B"
    },
    {
      name: "Amit Verma",
      phone: "9876543212",
      source: "Referral",
      status: "Visit Scheduled",
      agent: "Agent A"
    },
    {
      name: "Neha Gupta",
      phone: "9876543213",
      source: "Website",
      status: "Booked",
      agent: "Agent C"
    }
  ]);

  console.log("Seed data inserted");

  process.exit();
}

seed();