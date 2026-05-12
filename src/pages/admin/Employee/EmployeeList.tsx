import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Edit, Trash2, Plus } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../../../store";
import { deleteEmployee, fetchEmployees } from "../../../store/employeeSlice";
import WarningDialog from "../../../components/WarningDialog";
import toast from "react-hot-toast";

const EmployeeList = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Local filter states (IMPORTANT)
  const [searchInput, setSearchInput] = useState("");
  const [roleInput, setRoleInput] = useState("");
  const [statusInput, setStatusInput] = useState("");

  // Applied filters (only after clicking search)
  const [filters, setFilters] = useState({
    search: "",
    role: "",
    status: "",
  });

  const loaderWidths = ["w-24", "w-32", "w-28", "w-24", "w-28", "w-16", "w-20"];

  /* For Pagination */
  const itemsPerPage = 5;
  const [currentPage, setCurrentPage] = useState(1);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;

  /**
   * Get data from Redux store
   * state.employees comes from store/index.ts
   */
  const { employees, loading, error } = useSelector(
    (state: RootState) => state.employees,
  );

  /**
   * Fetch employees on component mount
   */
  useEffect(() => {
    dispatch(fetchEmployees());
  }, [dispatch]);

  const openDeleteDialog = (id: string) => {
    setSelectedId(id);
    setIsDialogOpen(true);
  };

  const handleWarningDelete = async () => {
    if (selectedId !== null) {
      try {
        await dispatch(deleteEmployee({ id: selectedId })).unwrap();
        // You can’t catch errors properly - Without unwrap
        // Acts like normal async/await, Clean success/error handling - With unwrap

        // Success Toast
        toast.success("Employee deleted successfully");

        setSelectedId(null);
        setIsDialogOpen(false);
      } catch (err) {
        // Error Toast
        toast.error("Failed to delete employee");
      }
    }
  };

  const handleCancel = () => {
    setIsDialogOpen(false);
    setSelectedId(null);
  };

  /**
   * APPLY FILTER ON BUTTON CLICK
   */
  const handleSearch = () => {
    setFilters({
      search: searchInput,
      role: roleInput,
      status: statusInput,
    });
    setCurrentPage(1); // reset page
  };

  /**
   * CLEAR FILTERS
   */
  const handleClear = () => {
    setSearchInput("");
    setRoleInput("");
    setStatusInput("");

    setFilters({
      search: "",
      role: "",
      status: "",
    });
    setCurrentPage(1); // reset page
  };

  /**
   * FILTER LOGIC (SEARCH)
   */
  const filteredEmployees = useMemo(() => {
    return employees.filter((emp) => {
      const keyword = filters.search.toLowerCase();

      const matchSearch =
        emp.name.toLowerCase().includes(keyword) ||
        emp.email.toLowerCase().includes(keyword) ||
        String(emp.phone).toLowerCase().includes(keyword);

      const matchRole = filters.role ? emp.role === filters.role : true;

      const matchStatus =
        filters.status !== ""
          ? emp.status === (filters.status === "true")
          : true;

      return matchSearch && matchRole && matchStatus;
    });
  }, [employees, filters]);

  /* For date format */
  const formatDate = useCallback((dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }, []);

  /* For Pagination */
  const currentEmployees = filteredEmployees.slice(
    indexOfFirstItem,
    indexOfLastItem,
  );
  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage);

  /* For Showing records */
  const startItem =
    filteredEmployees.length === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(
    currentPage * itemsPerPage,
    filteredEmployees.length,
  );
  const totalItems = filteredEmployees.length;

  /**
   * Error state UI
   */
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="pt-9 pb-7 px-7 mt-18.5 bg-white rounded-lg border border-[#e5e7eb] relative">
      {/* ================= HEADER ================= */}
      <header className="breadcrumb-header">
        <h1>Employee List</h1>

        {/* Navigate to Add/Edit page */}
        <button
          className="list-add-button"
          onClick={() => navigate("/employee/add")}
        >
          <Plus size={19} />
          Add Employee
        </button>
      </header>
      {/* Search */}
      <div className="custom-filter-area">
        <div className="custom-search-area">
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search employee name, email, phone"
            className="search-input"
          />
        </div>
        <div className="filer-dropdown">
          <select
            value={roleInput}
            onChange={(e) => setRoleInput(e.target.value)}
          >
            <option value="" disabled>
              Select Role
            </option>
            <option value="HR">HR</option>
            <option value="SEO">SEO</option>
            <option value="Digital Marketing">Digital Marketing</option>
            <option value="Graphic Designer">Graphic Designer</option>
            <option value="Angular Developer">Angular Developer</option>
            <option value="React Developer">React Developer</option>
            <option value="UI Developer">UI Developer</option>
            <option value="Wordpress Developer">Wordpress Developer</option>
            <option value="Frontend Developer">Frontend Developer</option>
            <option value="Backend Developer">Backend Developer</option>
          </select>
        </div>
        <div className="filer-dropdown filer-dropdown-sm">
          <select
            value={statusInput}
            onChange={(e) => setStatusInput(e.target.value)}
          >
            <option value="" disabled>
              Select Status
            </option>
            <option value="true">Active</option>
            <option value="false">Inactive</option>
          </select>
        </div>
        <button className="search-button" onClick={handleSearch}>
          Search
        </button>
        <button className="clear-button" onClick={handleClear}>
          Clear
        </button>
      </div>
      {/* ================= TABLE ================= */}
      <table className="custom-table employee-table">
        <thead>
          <tr>
            <th>
              <div className="custom-datatable-header">
                <p>Name</p>
              </div>
            </th>
            <th>
              <div className="custom-datatable-header">
                <p>Email</p>
              </div>
            </th>
            <th>
              <div className="custom-datatable-header">
                <p>Phone</p>
              </div>
            </th>
            <th>
              <div className="custom-datatable-header">
                <p>Role</p>
              </div>
            </th>
            <th>
              <div className="custom-datatable-header">
                <p>Joining</p>
              </div>
            </th>
            <th>
              <div className="custom-datatable-header">
                <p>Status</p>
              </div>
            </th>
            <th>
              <div className="custom-datatable-header">
                <p>Action</p>
              </div>
            </th>
          </tr>
        </thead>

        <tbody>
          {loading ? (
            Array.from({ length: 5 }).map((_, rowIndex) => (
              <tr key={rowIndex}>
                {loaderWidths.map((w, colIndex) => (
                  <td key={colIndex}>
                    <div className="custom-datatable-cont">
                      <div
                        className={`h-6 bg-gray-200 rounded animate-pulse ${w}`}
                      ></div>
                    </div>
                  </td>
                ))}
              </tr>
            ))
          ) : filteredEmployees.length === 0 ? (
            // No Data
            <tr>
              <td colSpan={7} className="text-center py-6">
                <div className="custom-datatable-cont justify-center items-center flex-col gap-5">
                  <img
                    src="./../images/icon-norecords.svg"
                    alt=""
                    className="w-14"
                  />
                  <p className="text-xl! text-secondary! capitalize">
                    No employees found
                  </p>
                </div>
              </td>
            </tr>
          ) : (
            // Real Data
            currentEmployees.map((emp) => (
              <tr key={emp.id}>
                <td>
                  <div className="custom-datatable-cont">
                    <p>{emp.name}</p>
                  </div>
                </td>
                <td>
                  <div className="custom-datatable-cont">
                    <p>{emp.email}</p>
                  </div>
                </td>
                <td>
                  <div className="custom-datatable-cont">
                    <p>{emp.phone}</p>
                  </div>
                </td>
                <td>
                  <div className="custom-datatable-cont">
                    <p>{emp.role}</p>
                  </div>
                </td>
                <td>
                  <div className="custom-datatable-cont">
                    <p>{formatDate(emp.joiningDate)}</p>
                  </div>
                </td>

                <td>
                  <div className="custom-datatable-cont">
                    <span
                      className={`px-2 py-1 rounded-full text-[13px] font-medium capitalize ${
                        emp.status === true
                          ? "bg-green-100 text-green-600"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {emp.status == true ? "Active" : "Inactive"}
                    </span>
                  </div>
                </td>

                <td>
                  <div className="custom-datatable-cont gap-3">
                    <button
                      onClick={() => navigate(`/employee/edit/${emp.id}`)}
                      className="text-green-600 hover:text-green-800 cursor-pointer"
                    >
                      <Edit size={19} />
                    </button>

                    <button
                      className="text-red-600 hover:text-red-800 cursor-pointer"
                      onClick={() => openDeleteDialog(emp.id)}
                    >
                      <Trash2 size={19} />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <div className="flex justify-end items-center gap-2 mt-8">
        <p className="text-sm text-secondary mr-auto">
          Showing {startItem}–{endItem} of {totalItems} Results
        </p>
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((prev) => prev - 1)}
          className="px-3 pt-0.75 pb-1 text-secondary text-sm h-7 cursor-pointer disabled:opacity-50"
        >
          Prev
        </button>

        {/* Page Numbers */}
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            className={`px-3 pt-0.75 pb-1 rounded-md text-secondary text-sm h-7 border cursor-pointer ${
              currentPage === i + 1
                ? "bg-primary border-primary text-white"
                : ""
            }`}
          >
            {i + 1}
          </button>
        ))}

        {/* Next */}
        <button
          disabled={currentPage >= totalPages}
          onClick={() => setCurrentPage((prev) => prev + 1)}
          className="px-3 pt-0.75 pb-1 text-secondary text-sm h-7 cursor-pointer disabled:opacity-50"
        >
          Next
        </button>
      </div>
      {/* Warning DIALOG */}
      <WarningDialog
        isOpen={isDialogOpen}
        title="Delete Employee"
        message="Are you sure you want to delete this employee?"
        onConfirm={handleWarningDelete}
        onCancel={handleCancel}
      />
    </div>
  );
};

export default EmployeeList;
