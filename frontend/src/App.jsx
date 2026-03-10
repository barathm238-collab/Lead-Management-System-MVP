import { BrowserRouter,Routes,Route } from "react-router-dom";

import Sidebar from "./layout/Sidebar";
import Navbar from "./layout/Navbar";

import Dashboard from "./pages/Dashboard";
import Leads from "./pages/Leads";
import Pipeline from "./pages/Pipeline";
import Visits from "./pages/Visits";
import Agents from "./pages/Agents";

export default function App(){

  return(

    <BrowserRouter>

      <div className="flex">

        <Sidebar/>

        <div className="flex-1 flex flex-col bg-[#F5F1EC] min-h-screen">

          <Navbar/>

          <div className="p-8">

            <Routes>

              <Route path="/" element={<Dashboard/>}/>
              <Route path="/leads" element={<Leads/>}/>
              <Route path="/pipeline" element={<Pipeline/>}/>
              <Route path="/visits" element={<Visits/>}/>
              <Route path="/agents" element={<Agents/>}/>

            </Routes>

          </div>

        </div>

      </div>

    </BrowserRouter>

  );

}