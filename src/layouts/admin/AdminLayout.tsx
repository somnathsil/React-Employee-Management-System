import { Outlet } from "react-router-dom";
import AdminLeftbar from "./AdminLeftbar";
import AdminTopbar from "./AdminTopbar";
import { useState } from "react";

const AdminLayout = () => {
  // State to control sidebar open/collapsed
  const [sidebarOpen, setSidebarOpen] = useState(true);
  return (
    // this class controls collapse styling
    <div
      className={`flex flex-end min-h-screen ${!sidebarOpen ? "sidebar-collapsed" : ""}`}
    >
      <aside>
        <AdminLeftbar />
      </aside>

      <main className="main-wrapper">
        <AdminTopbar
          // toggles sidebar open/collapse
          onToggle={() => setSidebarOpen(!sidebarOpen)}
          isOpen={sidebarOpen}
        />
        <div className="custom-wrapper">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
