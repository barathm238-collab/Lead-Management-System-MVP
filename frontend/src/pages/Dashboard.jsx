import { useEffect,useState } from "react";
import api from "../services/api";

import Statcard from "../components/Statcard";
import PipelineChart from "../components/PipelineChart";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer
} from "recharts";

export default function Dashboard(){

  const [stats,setStats]=useState(null);

  useEffect(()=>{
    fetchDashboard();
  },[]);

  async function fetchDashboard(){

    try{

      const res=await api.get("/dashboard");
      setStats(res.data);

    }
    catch(err){
      console.error(err);
    }

  }

  if(!stats) return <div>Loading...</div>;

  const colors=[
    "#6D2E3A",
    "#4F46E5",
    "#16A34A",
    "#F59E0B"
  ];

  return(

    <div>

      <h1 className="text-3xl font-bold mb-8">
        Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">

        <Statcard title="Total Leads" value={stats.totalLeads}/>
        <Statcard title="Total Visits" value={stats.totalVisits}/>
        <Statcard title="Visits Today" value={stats.visitsToday}/>
        <Statcard title="Agents" value={stats.agentWorkload.length}/>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        <PipelineChart data={stats.leadsByStatus}/>

        <div className="bg-white p-6 rounded-xl shadow h-[350px]">

          <h3 className="text-lg font-semibold mb-4">
            Agent Workload
          </h3>

          <ResponsiveContainer width="100%" height="90%">

            <PieChart>

              <Pie
                data={stats.agentWorkload}
                dataKey="leads"
                nameKey="_id"
                outerRadius={120}
              >

                {stats.agentWorkload.map((entry,index)=>(
                  <Cell key={index} fill={colors[index%colors.length]}/>
                ))}

              </Pie>

              <Tooltip/>

            </PieChart>

          </ResponsiveContainer>

        </div>

      </div>

    </div>

  );
}