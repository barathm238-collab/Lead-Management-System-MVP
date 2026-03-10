import { useLocation } from "react-router-dom";

export default function Navbar(){

  const location = useLocation();

  const titles={
    "/":"Dashboard",
    "/leads":"Leads",
    "/pipeline":"Pipeline",
    "/visits":"Visits",
    "/agents":"Agents"
  };

  return(

    <div
      className="
      sticky top-0 z-40
      backdrop-blur-lg
      bg-white/60
      border-b
      shadow-sm
      px-8 py-4
      flex justify-between items-center
      "
    >

      <h1 className="text-xl font-bold text-gray-800">
        {titles[location.pathname] || "CRM"}
      </h1>

      <div className="flex items-center gap-4">

        <span className="text-sm text-gray-500">
          Lead Management CRM
        </span>

        <div
          className="
          w-9 h-9
          rounded-full
          bg-gradient-to-r
          from-purple-500
          to-pink-500
          shadow-md
          "
        />

      </div>

    </div>

  );

}