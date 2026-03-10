import { useEffect, useState } from "react";
import api from "../services/api";

export default function Visits() {

  const [leads, setLeads] = useState([]);
  const [visits, setVisits] = useState([]);

  const [form, setForm] = useState({
    leadId: "",
    date: "",
    agent: ""
  });

  useEffect(() => {
    fetchLeads();
    fetchVisits();
  }, []);

  async function fetchLeads() {
    try {
      const res = await api.get("/leads");
      setLeads(res.data);
    } catch (err) {
      console.error(err);
    }
  }

  async function fetchVisits() {
    try {
      const res = await api.get("/visits");
      setVisits(res.data);
    } catch (err) {
      console.error(err);
    }
  }

  async function scheduleVisit(e) {
    e.preventDefault();

    try {
      await api.post("/visits", form);

      setForm({
        leadId: "",
        date: "",
        agent: ""
      });

      fetchVisits();

    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div>

      <h1 className="text-3xl font-bold text-gray-800 mb-8">
        Visits
      </h1>

      {/* Visit Form */}

      <form
        onSubmit={scheduleVisit}
        className="bg-white p-6 rounded-xl shadow mb-8 flex gap-4"
      >

        <select
          value={form.leadId}
          onChange={(e) =>
            setForm({ ...form, leadId: e.target.value })
          }
          className="border p-2 rounded"
          required
        >
          <option value="">Select Lead</option>

          {leads.map((lead) => (
            <option key={lead._id} value={lead._id}>
              {lead.name}
            </option>
          ))}

        </select>

        <input
          type="datetime-local"
          value={form.date}
          onChange={(e) =>
            setForm({ ...form, date: e.target.value })
          }
          className="border p-2 rounded"
          required
        />

        <input
          type="text"
          placeholder="Agent Name"
          value={form.agent}
          onChange={(e) =>
            setForm({ ...form, agent: e.target.value })
          }
          className="border p-2 rounded"
          required
        />

        <button
          className="bg-[#6D2E3A] text-white px-4 py-2 rounded"
        >
          Schedule
        </button>

      </form>

      {/* Visits Table */}

      <div className="bg-white rounded-xl shadow overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="p-4 text-left">Lead</th>
              <th className="p-4 text-left">Date</th>
              <th className="p-4 text-left">Agent</th>
            </tr>
          </thead>

          <tbody>

            {visits.map((visit) => (

              <tr key={visit._id} className="border-t">

                <td className="p-4">
                  {visit.lead?.name || "Lead"}
                </td>

                <td className="p-4">
                  {new Date(visit.date).toLocaleString()}
                </td>

                <td className="p-4">
                  {visit.agent}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}