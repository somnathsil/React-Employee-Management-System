import { useEffect, useState } from "react";
import "./../style/AdminLayoutStyle.scss";
import { ChevronDown, LogOut } from "lucide-react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { sidebarMenu } from "../../types/leftmenu.types";

const AdminLeftbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const toggleMenu = (label: string) => {
    setOpenMenu(openMenu === label ? null : label);
  };

  const handleLogout = () => {
    localStorage.removeItem("authUser");
    localStorage.removeItem("isAuthenticated");
    navigate("/login", { replace: true });
  };

  // ✅ Get base path like /user, /employee, /department
  const getBasePath = (path: string) => {
    const segments = path.split("/").filter(Boolean);
    return segments.length ? `/${segments[0]}` : "/";
  };

  // useEffect(() => {
  //   const matchedMenu = sidebarMenu.find((menu) => {
  //     const basePath = menu.path
  //       ? getBasePath(menu.path)
  //       : menu.children
  //         ? getBasePath(menu.children[0].path!)
  //         : "";

  //     return location.pathname.startsWith(basePath);
  //   });

  //   if (matchedMenu) {
  //     setOpenMenu(matchedMenu.label);
  //   }
  // }, []);

  return (
    <div className="sidebar">
      <div className="sidebar-brand mb-9">
        <figure className="w-16 mx-auto mb-1">
          <img src="./../images/admin-logo.png" alt="" />
        </figure>
        <p className="text-md font-normal text-center text-black-200">
          Employee Management
        </p>
      </div>

      <nav>
        <ul className="sidebar-menu">
          {sidebarMenu.map((menu) => {
            const Icon = menu.icon;

            const basePath = menu.path
              ? getBasePath(menu.path)
              : menu.children
                ? getBasePath(menu.children[0].path!)
                : "";

            // Child active
            // const isChildActive = menu.children?.some((sub) =>
            //   location.pathname.startsWith(sub.path!),
            // );

            // Parent active (for all sub routes)
            const isParentActive = location.pathname.startsWith(basePath);

            const isOpen = openMenu === menu.label;

            return (
              <li
                key={menu.label}
                className={
                  menu.children && openMenu === menu.label
                    ? "dropdown-active"
                    : ""
                }
              >
                {!menu.children ? (
                  <NavLink
                    to={menu.path!}
                    className={({ isActive }) =>
                      isActive || isParentActive
                        ? "menu-item active"
                        : "menu-item"
                    }
                  >
                    <Icon size={18} />
                    <p>{menu.label}</p>
                  </NavLink>
                ) : (
                  <>
                    <div
                      className={`menu-item ${openMenu === menu.label ? "active" : ""}`}
                      onClick={() => toggleMenu(menu.label)}
                    >
                      <Icon size={18} />
                      <p>{menu.label}</p>
                      <ChevronDown
                        size={16}
                        className={`arrow ${isOpen ? "open" : ""}`}
                      />
                    </div>

                    {isOpen && (
                      <ul className="submenu menu-open fade-in">
                        {menu.children.map((sub) => (
                          <li key={sub.label}>
                            <NavLink
                              to={sub.path!}
                              className={() => "submenu-item"}
                            >
                              <p>{sub.label}</p>
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      <button className="logout-btn" onClick={handleLogout}>
        <LogOut size={18} className="!text-white" />
        Logout
      </button>
    </div>
  );
};

export default AdminLeftbar;
