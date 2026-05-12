import { Edit, Trash2, Plus, IndianRupee, Download } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import type { AppDispatch, RootState } from "../../../store";
import { useEffect, useMemo, useState } from "react";
import { deleteSalary, fetchSalary } from "../../../store/salarySlice";
import toast from "react-hot-toast";
import WarningDialog from "../../../components/WarningDialog";

const SalaryList = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const loaderWidths = [
    "w-30 ",
    "w-20",
    "w-28",
    "w-20",
    "w-22",
    "w-22",
    "w-20",
  ];

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Search (instant)
  const [searchInput, setSearchInput] = useState("");

  // Provident Fund (UI + applied filter)
  const [providentFundInput, setProvidentFundInput] = useState("");
  const [providentFundFilter, setProvidentFundFilter] = useState("");

  // Status (UI + applied filter)
  const [statusInput, setStatusInput] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  /* For Pagination */
  const itemsPerPage = 5;
  const [currentPage, setCurrentPage] = useState(1);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;

  // For PDF download
  const handlePDFDownload = () => {
    const link = document.createElement("a");
    link.href = "./../images/sample-salary.pdf";
    link.download = "salary-details.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  /**
   * Get data from Redux store
   * state.salary comes from store/index.ts
   */

  const { salary, loading } = useSelector((state: RootState) => state.salary);

  /**
   * Fetch salary on component mount
   */
  useEffect(() => {
    dispatch(fetchSalary());
  }, [dispatch]);

  const openDeleteDialog = (id: string) => {
    setSelectedId(id);
    setIsDialogOpen(true);
  };

  const handleWarningDelete = async () => {
    if (selectedId) {
      try {
        await dispatch(deleteSalary({ id: selectedId })).unwrap();
        // You can’t catch errors properly - Without unwrap
        // Acts like normal async/await, Clean success/error handling - With unwrap

        // Success Toast
        toast.success("Employee deleted successfully");

        setSelectedId(null);
        setIsDialogOpen(false);
      } catch (err) {
        // Error Toast
        toast.error("Failed to delete department");
      }
    }
  };

  const handleCancel = () => {
    setIsDialogOpen(false);
    setSelectedId(null);
  };

  /**
   * Apply salary and status filter for button
   */
  const handleSearch = () => {
    setStatusFilter(statusInput);
    setProvidentFundFilter(providentFundInput);
    setCurrentPage(1);
  };

  /**
   * CLEAR FILTERS
   */
  // Clear filters
  const handleClear = () => {
    setSearchInput("");
    setStatusInput("");
    setStatusFilter("");
    setProvidentFundInput("");
    setProvidentFundFilter("");
    setCurrentPage(1);
  };

  /**
   * FILTER LOGIC (SEARCH)
   */
  const filteredSalary = useMemo(() => {
    const keyword = searchInput.trim().toLowerCase();

    return salary.filter((item) => {
      // Search (name + id)
      const matchSearch =
        (item.employee_name ?? "").toLowerCase().includes(keyword) ||
        (item.employee_id ?? "").toLowerCase().includes(keyword);

      // Status (string → boolean)
      const selectedStatus =
        statusFilter === "" ? null : statusFilter === "true";

      const matchStatus =
        selectedStatus === null ? true : item.status === selectedStatus;

      // PF filter
      const matchProvidentFund =
        !providentFundFilter ||
        (item.pf ?? "").toLowerCase() === providentFundFilter;

      return matchSearch && matchStatus && matchProvidentFund;
    });
  }, [salary, searchInput, statusFilter, providentFundFilter]);

  /* For Pagination */
  const currentSlice = filteredSalary.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredSalary.length / itemsPerPage);

  // Fix page overflow
  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages || 1);
    }
  }, [totalPages]);

  /* For Showing records */
  const startItem =
    filteredSalary.length === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, filteredSalary.length);
  const totalItems = filteredSalary.length;

  return (
    <div className="pt-9 pb-7 px-7 mt-18.5 bg-white rounded-lg border border-[#e5e7eb] relative">
      {/* Header */}
      <header className="breadcrumb-header">
        <h1>Salary List</h1>

        <button
          className="list-add-button"
          onClick={() => navigate("/salary/add")}
        >
          <Plus size={19} />
          Add Salary
        </button>
      </header>

      {/* Search */}
      <div className="custom-filter-area">
        <div className="custom-search-area">
          <input
            type="text"
            placeholder="Search employee name, id"
            className="search-input"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
        </div>
        <div className="filer-dropdown filer-dropdown-sm">
          <select
            value={providentFundInput}
            onChange={(e) => setProvidentFundInput(e.target.value)}
          >
            <option value="" disabled>
              Select PF
            </option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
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

      {/* Table */}
      <table className="custom-table salary-table">
        <thead>
          <tr>
            <th>
              <div className="custom-datatable-header">
                <p>Employee Name</p>
              </div>
            </th>
            <th>
              <div className="custom-datatable-header">
                <p>Employee ID</p>
              </div>
            </th>
            <th>
              <div className="custom-datatable-header">
                <p>Role</p>
              </div>
            </th>
            <th>
              <div className="custom-datatable-header">
                <p>Provident Fund</p>
              </div>
            </th>
            <th>
              <div className="custom-datatable-header">
                <p>Salary</p>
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
          ) : filteredSalary.length === 0 ? (
            // No Data
            <tr>
              <td colSpan={3} className="text-center py-6">
                <div className="custom-datatable-cont justify-center items-center flex-col gap-5">
                  <img
                    src="/images/icon-norecords.svg"
                    alt=""
                    className="w-14"
                  />
                  <p className="text-xl! text-secondary! capitalize">
                    No employee found
                  </p>
                </div>
              </td>
            </tr>
          ) : (
            currentSlice.map((item) => (
              <tr key={item.id}>
                <td>
                  <div className="custom-datatable-cont">
                    <p>{item.employee_name}</p>
                  </div>
                </td>
                <td>
                  <div className="custom-datatable-cont">
                    <p>{item.employee_id}</p>
                  </div>
                </td>
                <td>
                  <div className="custom-datatable-cont">
                    <p>{item.role}</p>
                  </div>
                </td>
                {/* PF */}
                <td>
                  <div className="custom-datatable-cont ml-9">
                    <span
                      className={`px-2.5 py-0.75 rounded-lg text-[13px] font-medium border ${
                        item.pf === "Yes"
                          ? " text-green-600 border-green-600"
                          : " text-red-600 border-red-600"
                      }`}
                    >
                      {item.pf}
                    </span>
                  </div>
                </td>
                <td>
                  <div className="custom-datatable-cont">
                    <p className="flex! items-center gap-x-px">
                      <IndianRupee className="text-secondary" size={14} />
                      {item.salary}
                    </p>
                  </div>
                </td>
                {/* Status */}
                <td>
                  <div className="custom-datatable-cont">
                    <span
                      className={`px-2 py-1 rounded-full text-[13px] font-medium ${
                        item.status === true
                          ? "bg-green-100 text-green-600"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {item.status === true ? "Active" : "Inactive"}
                    </span>
                  </div>
                </td>

                {/* Actions */}
                <td>
                  <div className="custom-datatable-cont gap-2">
                    <button
                      onClick={handlePDFDownload}
                      className="text-primary hover:text-primary-dark cursor-pointer transition duration-300 ease-in-out"
                      title="Download"
                    >
                      <Download size={19} />
                    </button>
                    <button
                      className="text-green-600 hover:text-green-800 cursor-pointer transition duration-300 ease-in-out"
                      title="Edit"
                      onClick={() => navigate(`/salary/edit/${item.id}`)}
                    >
                      <Edit size={19} />
                    </button>
                    <button
                      className="text-red-600 hover:text-red-800 cursor-pointer transition duration-300 ease-in-out"
                      title="Delete"
                      onClick={() => openDeleteDialog(item.id)}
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
      {/* Pagination */}
      {!loading && filteredSalary.length > 0 && (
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
      )}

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

export default SalaryList;
