import { useState, useRef, useEffect } from "react";
import { ChartNoAxesColumnDecreasing, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

// 🔹 Props coming from AdminLayout
type AdminTopbarProps = {
  onToggle: () => void; // function to toggle sidebar
  isOpen: boolean; // current sidebar state (open / collapsed)
};

export default function AdminTopbar({ onToggle, isOpen }: AdminTopbarProps) {
  const navigate = useNavigate();
  const authUser = localStorage.getItem("authUser");
  const user = authUser ? JSON.parse(authUser) : null;

  // State to control profile dropdown open/close
  const [open, setOpen] = useState(false);

  // Ref to detect outside click for dropdown
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setOpen(false); // close dropdown
      }
    };

    document.addEventListener("mousedown", handler);

    // Cleanup event listener
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <header className="main-header">
      {/* Sidebar toggle button */}
      <button onClick={onToggle} className="p-2 cursor-pointer">
        {/* 
          Icon changes based on sidebar state
          isOpen = true  → sidebar open → show menu icon
          isOpen = false → sidebar closed → show cross icon
        */}
        {isOpen ? (
          <ChartNoAxesColumnDecreasing
            size={22}
            className="rotate-90 stroke-primary"
          />
        ) : (
          <X size={22} className="stroke-primary" />
        )}
      </button>

      {/* Profile dropdown section */}
      <div className="relative" ref={dropdownRef}>
        {/* Profile button */}
        <button
          onClick={() => setOpen(!open)} // toggle dropdown
          className="flex items-center gap-3 cursor-pointer"
        >
          {/* Avatar */}
          <span className="size-9 rounded-full bg-primary flex items-center justify-center text-white text-base font-semibold uppercase">
            {user?.username
              ? user.username
                  .split(" ")
                  .map((n: string) => n[0])
                  .join("")
              : "JD"}
          </span>

          {/* User info */}
          <p className="text-sm font-medium text-left">
            {user?.username || "Jhon Doe"}
            <span className="block text-primary">Admin</span>
          </p>
        </button>

        {/* Dropdown menu */}
        <div
          className={`absolute right-0 mt-4 w-56 py-3 bg-white rounded-lg shadow-[0_2px_5px_rgba(0,0,0,0.1)]
          transition-all duration-300 origin-top border border-primary
          ${
            open
              ? "scale-100 opacity-100 translate-y-0" // visible state
              : "scale-95 opacity-0 -translate-y-2 pointer-events-none" // hidden state
          }`}
        >
          <p className="text-sm font-normal text-center mb-1 px-2">
            {user?.username}
          </p>
          <p className="text-primary text-sm font-normal text-center px-2">
            {user?.email}
          </p>
          <ul className="mt-4 mb-1 text-sm">
            {/* Profile option */}
            {/* <li className="px-4 py-2 hover:text-primary-dark cursor-pointer text-secondary font-medium transition-all duration-300 border-b border-b-[#f4f4f4]">
              Edit Profile
            </li> */}
            {/* Settings option */}
            <li
              className="px-4 py-2 hover:text-primary-dark cursor-pointer font-normal transition-all duration-300 border border-gray-300 rounded-md mx-4 text-center"
              onClick={() => navigate("/change-password")}
            >
              Change Password
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
