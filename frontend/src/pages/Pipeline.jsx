import { useEffect, useState } from "react";
import api from "../services/api";

export default function Pipeline() {

  const [leads, setLeads] = useState([]);

  useEffect(() => {
    fetchLeads();
  }, []);

  async function fetchLeads() {
    try {
      const res = await api.get("/leads");
      setLeads(res.data);
    } catch (err) {
      console.error(err);
    }
  }

  const stages = [
    "New Lead",
    "Contacted",
    "Visit Scheduled",
    "Booked"
  ];

  return (
    <div>

      <h1 className="text-3xl font-bold text-gray-800 mb-8">
        Pipeline
      </h1>

      <div className="grid grid-cols-4 gap-6">

        {stages.map((stage) => {

          const stageLeads = leads.filter(
            (lead) => lead.status === stage
          );

          return (
            <div
              key={stage}
              className="bg-white rounded-xl shadow p-4"
            >

              <h2 className="font-semibold mb-4 text-gray-700">
                {stage}
              </h2>

              <div className="flex flex-col gap-3">

                {stageLeads.map((lead) => (

                  <div
                    key={lead._id}
                    className="bg-gray-50 p-3 rounded border"
                  >

                    <div className="font-medium">
                      {lead.name}
                    </div>

                    <div className="text-sm text-gray-500">
                      {lead.phone}
                    </div>

                  </div>

                ))}

              </div>

            </div>
          );
        })}

      </div>

    </div>
  );
}