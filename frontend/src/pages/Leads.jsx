import { useEffect, useState } from "react";
import api from "../services/api";
import AddLeadModal from "../components/AddLeadModal";

export default function Leads(){

  const [leads,setLeads]=useState([]);
  const [openModal,setOpenModal]=useState(false);

  useEffect(()=>{
    fetchLeads();
  },[]);

  async function fetchLeads(){
    try{
      const res=await api.get("/leads");
      setLeads(res.data);
    }
    catch(err){
      console.error(err);
    }
  }

  return(
    <div>

      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Leads
      </h1>

      <button
        onClick={()=>setOpenModal(true)}
        className="mb-4 bg-[#6D2E3A] text-white px-4 py-2 rounded"
      >
        + Add Lead
      </button>

      <div className="bg-white rounded-xl shadow overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-100 text-sm uppercase text-gray-600">
            <tr>
              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-left">Phone</th>
              <th className="p-4 text-left">Source</th>
              <th className="p-4 text-left">Status</th>
            </tr>
          </thead>

          <tbody>

            {leads.map((lead)=>{

              const statusColor=
                lead.status==="New Lead"?"bg-blue-100 text-blue-700":
                lead.status==="Contacted"?"bg-yellow-100 text-yellow-700":
                lead.status==="Visit Scheduled"?"bg-purple-100 text-purple-700":
                lead.status==="Booked"?"bg-green-100 text-green-700":
                "bg-gray-100 text-gray-700";

              return(

                <tr key={lead._id} className="border-t hover:bg-gray-50">

                  <td className="p-4 font-medium">
                    {lead.name}
                  </td>

                  <td className="p-4">
                    {lead.phone}
                  </td>

                  <td className="p-4">
                    {lead.source}
                  </td>

                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-sm ${statusColor}`}>
                      {lead.status}
                    </span>
                  </td>

                </tr>

              );

            })}

          </tbody>

        </table>

      </div>

      <AddLeadModal
        open={openModal}
        onClose={()=>setOpenModal(false)}
        refresh={fetchLeads}
      />

    </div>
  );
}