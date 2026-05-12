import { Edit, Trash2, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";

const DepartmentList = () => {
  const navigate = useNavigate();
  const departments: any[] = [
    {
      id: "EMP001",
      department_name: "John Doe",
      email: "john@example.com",
      phone: "9876543210",
      role: "HR",
      status: "Active",
      joiningDate: "2024-01-10",
    },
    {
      id: "EMP002",
      department_name: "Jane Smith",
      email: "jane@example.com",
      phone: "9123456780",
      role: "IT",
      status: "Inactive",
      joiningDate: "2023-09-15",
    },
    {
      id: "EMP003",
      department_name: "John Doe",
      email: "john@example.com",
      phone: "9876543210",
      role: "HR",
      status: "Active",
      joiningDate: "2024-01-10",
    },
    {
      id: "EMP004",
      department_name: "Jane Smith",
      email: "jane@example.com",
      phone: "9123456780",
      role: "IT",
      status: "Inactive",
      joiningDate: "2023-09-15",
    },
  ];

  return (
    <div className="pt-9 pb-7 px-7 mt-18.5 bg-white rounded-lg border border-[#e5e7eb] relative">
      {/* Header */}
      <header className="breadcrumb-header">
        <h1>Department List</h1>

        <button
          className="list-add-button"
          onClick={() => navigate("/department/add-edit")}
        >
          <Plus size={19} />
          Add Department
        </button>
      </header>

      {/* Search */}
      <div className="custom-filter-area">
        <div className="custom-search-area">
          <input
            type="text"
            placeholder="Search department name"
            className="search-input"
          />
        </div>
        <div className="filer-dropdown filer-dropdown-sm">
          <select>
            <option disabled selected>
              Status
            </option>
            <option>Active</option>
            <option>In Active</option>
          </select>
        </div>
        <button className="search-button">Search</button>
        <button className="clear-button">Clear</button>
      </div>

      {/* Table */}
      <table className="custom-table department-table">
        <thead>
          <tr>
            <th>
              <div className="custom-datatable-header">
                <p>Department Name</p>
              </div>
            </th>
            <th>
              <div className="custom-datatable-header">
                <p>Status</p>
              </div>
            </th>
            <th className="text-center">
              <div className="custom-datatable-header">
                <p>Action</p>
              </div>
            </th>
          </tr>
        </thead>

        <tbody>
          {departments.map((emp) => (
            <tr key={emp.id}>
              <td>
                <div className="custom-datatable-cont">
                  <p>{emp.department_name}</p>
                </div>
              </td>

              {/* Status */}
              <td>
                <div className="custom-datatable-cont">
                  <span
                    className={`px-2 py-1 rounded-full text-[13px] font-medium ${
                      emp.status === "Active"
                        ? "bg-green-100 text-green-600"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {emp.status}
                  </span>
                </div>
              </td>

              {/* Actions */}
              <td>
                <div className="custom-datatable-cont gap-3">
                  <button className="text-green-600 hover:text-green-800 cursor-pointer transition duration-300 ease-in-out">
                    <Edit size={19} />
                  </button>
                  <button className="text-red-600 hover:text-red-800 cursor-pointer transition duration-300 ease-in-out">
                    <Trash2 size={19} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DepartmentList;
