import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {

  const location = useLocation();

 const menu = [
  { name: "Dashboard", path: "/" },
  { name: "Leads", path: "/leads" },
  { name: "Pipeline", path: "/pipeline" },
  { name: "Visits", path: "/visits" },
  { name: "Agents", path: "/agents" }
];

  return (
    <div className="w-60 bg-[#1E1E1E] text-white min-h-screen p-6">

      <h1 className="text-xl font-bold mb-10">
        CRM
      </h1>

      <div className="flex flex-col gap-3">

        {menu.map((item) => (

          <Link
            key={item.path}
            to={item.path}
            className={`px-4 py-2 rounded 
            ${location.pathname === item.path
                ? "bg-[#6D2E3A]"
                : "hover:bg-[#2a2a2a]"
            }`}
          >
            {item.name}
          </Link>

        ))}

      </div>

    </div>
  );
}