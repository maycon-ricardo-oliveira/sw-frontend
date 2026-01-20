import { NavLink } from "react-router-dom";

export function Sidebar() {
  return (
    <aside className="w-56 bg-white border-r border-[#dadada] p-4">
      <h1 className="text-xl font-bold mb-6">📊 Star Metrics</h1>

      <nav className="flex flex-col gap-2 text-sm">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `px-3 py-2 rounded font-medium ${
              isActive
                ? "bg-[#0ab463] text-white"
                : "text-gray-700 hover:bg-gray-100"
            }`
          }
        >
          🔍 Search
        </NavLink>

        <NavLink
          to="/metrics"
          className={({ isActive }) =>
            `px-3 py-2 rounded font-medium ${
              isActive
                ? "bg-[#0ab463] text-white"
                : "text-gray-700 hover:bg-gray-100"
            }`
          }
        >
          📈 Metrics
        </NavLink>
      </nav>
    </aside>
  );
}
