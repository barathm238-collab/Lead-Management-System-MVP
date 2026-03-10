import { useState } from "react";
import api from "../services/api";

export default function AddLeadModal({ open, onClose, refresh }) {

  const [form, setForm] = useState({
    name: "",
    phone: "",
    source: ""
  });

  async function submitLead(e) {
    e.preventDefault();

    try {

      await api.post("/leads", form);

      setForm({
        name: "",
        phone: "",
        source: ""
      });

      refresh();
      onClose();

    } catch (err) {
      console.error(err);
    }
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

      <div className="bg-white p-6 rounded-xl shadow-xl w-[400px]">

        <h2 className="text-xl font-bold mb-4">
          Add Lead
        </h2>

        <form onSubmit={submitLead} className="flex flex-col gap-3">

          <input
            placeholder="Name"
            className="border p-2 rounded"
            value={form.name}
            onChange={(e)=>setForm({...form,name:e.target.value})}
          />

          <input
            placeholder="Phone"
            className="border p-2 rounded"
            value={form.phone}
            onChange={(e)=>setForm({...form,phone:e.target.value})}
          />

          <input
            placeholder="Source"
            className="border p-2 rounded"
            value={form.source}
            onChange={(e)=>setForm({...form,source:e.target.value})}
          />

          <div className="flex gap-3 mt-3">

            <button className="bg-[#6D2E3A] text-white px-4 py-2 rounded">
              Create
            </button>

            <button
              type="button"
              onClick={onClose}
              className="border px-4 py-2 rounded"
            >
              Cancel
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}