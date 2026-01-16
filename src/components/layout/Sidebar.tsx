// src/components/layout/Sidebar.tsx
import { useNavigate } from "react-router-dom";

interface Props {
  menuOpen: boolean;
  toggle(): void;
}

export function Sidebar({ menuOpen, toggle }: Props) {
  const navigate = useNavigate();

  return (
    <div
      className={`bg-white border-r border-[#dadada] transition-all duration-300
        ${menuOpen ? "w-48" : "w-12"}
      `}
    >
      <button
        onClick={toggle}
        className="w-full h-12 border-b border-[#dadada] font-bold"
      >
        {menuOpen ? "≪" : "≫"}
      </button>

      <div className="p-2 space-y-2">
        <button
          onClick={() => navigate("/")}
          className="w-full text-left text-sm px-2 py-1 font-bold hover:bg-gray-100 rounded"
        >
          {menuOpen && "Home"}
        </button>

        <button
          onClick={() => navigate("/metrics")}
          className="w-full text-left text-sm px-2 py-1 font-bold hover:bg-gray-100 rounded"
        >
          {menuOpen && "Metrics"}
        </button>
      </div>
    </div>
  );
}
