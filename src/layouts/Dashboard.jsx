import { NavLink, Outlet } from "react-router-dom";

export default function Dashboard() {
  return (
    <div className="flex h-full w-full ">
      <div className="bg-gray-800 h-screen w-70 rounded-r-lg  ">
        <NavLink to="/dashboard" className="text-white block p-4">Asosiy</NavLink>
        <NavLink to="/dashboard/oqituvchilar" className="text-white block p-4">Oqituvchilar</NavLink>
        <NavLink to="/dashboard/oquvchilar" className="text-white block p-4">Oquvchilar</NavLink>
      </div>
      <div className=" bg-[#f2f2f2] w-full">
        <Outlet/>
      </div>
    </div>
  );
}
