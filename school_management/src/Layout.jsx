import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="flex h-screen bg-linear-to-br from-gray-50 via-blue-50/30 to-indigo-50/30">
      <Sidebar/>
      <div className="flex flex-col flex-1 min-w-0 transition-all duration-300 ease-in-out">
        <Topbar/>
        <main className="flex-1 p-6 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            <Outlet/>
          </div>
        </main>
      </div>
    </div>
  );
}