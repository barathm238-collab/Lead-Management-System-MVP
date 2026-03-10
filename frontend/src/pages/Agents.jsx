import { useEffect, useState } from "react";
import api from "../services/api";

export default function Agents() {

  const [agents, setAgents] = useState([]);
  const [name, setName] = useState("");

  useEffect(() => {
    fetchAgents();
  }, []);

  async function fetchAgents() {
    try {
      const res = await api.get("/agents");
      setAgents(res.data);
    } catch (err) {
      console.error(err);
    }
  }

  async function createAgent(e) {
    e.preventDefault();

    try {
      await api.post("/agents", { name });

      setName("");
      fetchAgents();

    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div>

      <h1 className="text-3xl font-bold text-gray-800 mb-8">
        Agents
      </h1>

      {/* Add Agent */}

      <form
        onSubmit={createAgent}
        className="bg-white p-6 rounded-xl shadow mb-8 flex gap-4"
      >

        <input
          type="text"
          placeholder="Agent Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 rounded w-60"
          required
        />

        <button
          className="bg-[#6D2E3A] text-white px-4 py-2 rounded"
        >
          Add Agent
        </button>

      </form>

      {/* Agents Table */}

      <div className="bg-white rounded-xl shadow overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-100 text-gray-600 text-sm uppercase">
            <tr>
              <th className="p-4 text-left">Agent Name</th>
              <th className="p-4 text-left">Agent ID</th>
            </tr>
          </thead>

          <tbody>

            {agents.map((agent) => (

              <tr
                key={agent._id}
                className="border-t hover:bg-gray-50"
              >

                <td className="p-4 font-medium">
                  {agent.name}
                </td>

                <td className="p-4 text-gray-600">
                  {agent._id}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}