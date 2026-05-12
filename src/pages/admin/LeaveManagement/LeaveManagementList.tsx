import { Edit, Trash2, Plus } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import type { AppDispatch, RootState } from "../../../store";
import { useCallback, useEffect, useMemo, useState } from "react";
import { deleteLeave, fetchLeaves } from "../../../store/leaveSlice";
import toast from "react-hot-toast";
import WarningDialog from "../../../components/WarningDialog";

const LeaveManagementList = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const loaderWidths = ["w-36", "w-24", "w-44", "w-36", "w-24", "w-20"];

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Search (instant)
  const [searchInput, setSearchInput] = useState("");

  // Status (UI + applied filter)
  const [statusInput, setStatusInput] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  // Leave type (UI + applied filter)
  const [leaveTypeInput, setleaveTypeInput] = useState("");
  const [leaveTypeFilter, setLeaveTypeFilter] = useState("");

  /* For Pagination */
  const itemsPerPage = 5;
  const [currentPage, setCurrentPage] = useState(1);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;

  /**
   * Get data from Redux store
   * state.leaves comes from store/index.ts
   */
  const { leaves, loading } = useSelector((state: RootState) => state.leaves);

  /**
   * Fetch leaves on component mount
   */
  useEffect(() => {
    dispatch(fetchLeaves());
  }, [dispatch]);

  const openDeleteDialog = (id: string) => {
    setSelectedId(id);
    setIsDialogOpen(true);
  };

  const handleWarningDelete = async () => {
    if (selectedId) {
      try {
        await dispatch(deleteLeave({ id: selectedId })).unwrap();
        // You can’t catch errors properly - Without unwrap
        // Acts like normal async/await, Clean success/error handling - With unwrap

        // Success Toast
        toast.success("Leave deleted successfully");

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
   * Apply leave type and status filter for button
   */
  const handleSearch = () => {
    setStatusFilter(statusInput);
    setLeaveTypeFilter(leaveTypeInput);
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
    setleaveTypeInput("");
    setLeaveTypeFilter("");
    setCurrentPage(1);
  };

  /**
   * FILTER LOGIC (SEARCH)
   */
  const filteredLeave = useMemo(() => {
    const keyword = searchInput.toLowerCase();

    return leaves.filter((item) => {
      const matchSearch = item.employee_name?.toLowerCase().includes(keyword);

      const matchStatus =
        statusFilter !== "" ? item.status === statusFilter : true;

      const matchLeaveType =
        leaveTypeFilter !== ""
          ? item.leave_type?.toLowerCase() === leaveTypeFilter.toLowerCase()
          : true;

      return matchSearch && matchStatus && matchLeaveType;
    });
  }, [leaves, searchInput, statusFilter, leaveTypeFilter]);

  /* For date format */
  const formatDate = useCallback((dateString?: string | null) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }, []);

  /* For Pagination */
  const currentLeave = filteredLeave.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredLeave.length / itemsPerPage);

  // Fix page overflow
  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages || 1);
    }
  }, [totalPages]);

  /* For Showing records */
  const startItem =
    filteredLeave.length === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, filteredLeave.length);
  const totalItems = filteredLeave.length;

  return (
    <div className="pt-9 pb-7 px-7 mt-18.5 bg-white rounded-lg border border-[#e5e7eb] relative">
      {/* Header */}
      <header className="breadcrumb-header">
        <h1>Leave Management List</h1>

        <button
          className="list-add-button"
          onClick={() => navigate("/leave/add")}
        >
          <Plus size={19} />
          Add Leave
        </button>
      </header>

      {/* Search */}
      <div className="custom-filter-area">
        <div className="custom-search-area w-[calc(100%-630px)]!">
          <input
            type="text"
            placeholder="Search employee name"
            className="search-input"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
        </div>
        <div className="filer-dropdown filer-dropdown w-47.5!">
          <select
            value={leaveTypeInput}
            onChange={(e) => setleaveTypeInput(e.target.value)}
          >
            <option value="" disabled>
              Select Leave Type
            </option>
            <option value="sick">Sick</option>
            <option value="casual">Casual</option>
            <option value="plivilage">Plivilage</option>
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
            <option value="0">Rejected</option>
            <option value="1">Approved</option>
            <option value="2">Pending</option>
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
      <table className="custom-table leave-table">
        <thead>
          <tr>
            <th>
              <div className="custom-datatable-header">
                <p>Employee Name</p>
              </div>
            </th>
            <th>
              <div className="custom-datatable-header">
                <p>Leave Type</p>
              </div>
            </th>
            <th>
              <div className="custom-datatable-header">
                <p>Date</p>
              </div>
            </th>
            <th>
              <div className="custom-datatable-header">
                <p>Reason</p>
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
          ) : filteredLeave.length === 0 ? (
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
                    No leave found
                  </p>
                </div>
              </td>
            </tr>
          ) : (
            // Real Data
            currentLeave.map((item) => (
              <tr key={item.id}>
                <td>
                  <div className="custom-datatable-cont">
                    <p>{item.employee_name}</p>
                  </div>
                </td>
                <td>
                  <div className="custom-datatable-cont">
                    <p
                      className={`px-3 py-0.75 rounded-full text-[13px]! font-medium capitalize border ${
                        item.leave_type === "sick"
                          ? "bg-orange-100 border-orange-600 text-orange-600!"
                          : item.leave_type === "casual"
                            ? "bg-blue-100 border-blue-600 text-blue-600!"
                            : "bg-purple-100 border-purple-600 text-purple-600!"
                      }`}
                    >
                      {item.leave_type}
                    </p>
                  </div>
                </td>
                <td>
                  <div className="custom-datatable-cont">
                    <p>
                      {item.date
                        ? formatDate(item.date)
                        : item.start_date && item.end_date
                          ? `${formatDate(item.start_date)} - ${formatDate(item.end_date)}`
                          : "-"}
                    </p>
                  </div>
                </td>
                <td>
                  <div className="custom-datatable-cont">
                    <p>{item.reason}</p>
                  </div>
                </td>

                {/* Status */}
                <td>
                  <div className="custom-datatable-cont">
                    <span
                      className={`px-2 py-1 rounded-full text-[13px] font-medium ${
                        item.status === "0"
                          ? "bg-red-100 text-red-600"
                          : item.status === "1"
                            ? "bg-green-100 text-green-600"
                            : "bg-yellow-100 text-yellow-600"
                      }`}
                    >
                      {item.status === "0"
                        ? "Rejected"
                        : item.status === "1"
                          ? "Approved"
                          : "Pending"}
                    </span>
                  </div>
                </td>

                {/* Actions */}
                <td>
                  <div className="custom-datatable-cont gap-3">
                    <button
                      className="text-green-600 hover:text-green-800 cursor-pointer transition duration-300 ease-in-out"
                      onClick={() => navigate(`/leave/edit/${item.id}`)}
                    >
                      <Edit size={19} />
                    </button>
                    <button
                      className="text-red-600 hover:text-red-800 cursor-pointer transition duration-300 ease-in-out"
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
      {!loading && filteredLeave.length > 0 && (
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
        title="Delete Leave"
        message="Are you sure you want to delete this leave?"
        onConfirm={handleWarningDelete}
        onCancel={handleCancel}
      />
    </div>
  );
};

export default LeaveManagementList;
