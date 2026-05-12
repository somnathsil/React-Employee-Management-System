import { Edit, Trash2, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { AppDispatch, RootState } from "../../../store";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useMemo, useState } from "react";
import WarningDialog from "../../../components/WarningDialog";
import toast from "react-hot-toast";
import { deleteRole, fetchRole } from "../../../store/roleSlice";

const RoletList = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const loaderWidths = ["w-44", "w-20", "w-20"];

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Search (instant)
  const [searchInput, setSearchInput] = useState("");

  // Status (UI + applied filter)
  const [statusInput, setStatusInput] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  /* For Pagination */
  const itemsPerPage = 5;
  const [currentPage, setCurrentPage] = useState(1);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;

  /**
   * Get data from Redux store
   * state.role comes from store/index.ts
   */
  const { roles, loading } = useSelector((state: RootState) => state.roles);

  /**
   * Fetch roles on component mount
   */
  useEffect(() => {
    dispatch(fetchRole());
  }, [dispatch]);

  const openDeleteDialog = (id: string) => {
    setSelectedId(id);
    setIsDialogOpen(true);
  };

  const handleWarningDelete = async () => {
    if (selectedId) {
      try {
        await dispatch(deleteRole({ id: selectedId })).unwrap();
        // You can’t catch errors properly - Without unwrap
        // Acts like normal async/await, Clean success/error handling - With unwrap

        // Success Toast
        toast.success("Role deleted successfully");

        setSelectedId(null);
        setIsDialogOpen(false);
      } catch (err) {
        // Error Toast
        toast.error("Failed to delete role");
      }
    }
  };

  const handleCancel = () => {
    setIsDialogOpen(false);
    setSelectedId(null);
  };

  /**
   * Apply status filter for button
   */
  const handleSearch = () => {
    setStatusFilter(statusInput);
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
    setCurrentPage(1);
  };

  /**
   * FILTER LOGIC (SEARCH)
   */
  const filteredRole = useMemo(() => {
    const keyword = searchInput.toLowerCase();

    return roles.filter((role) => {
      const matchSearch = role.role_name?.toLowerCase().includes(keyword);

      const matchStatus =
        statusFilter !== "" ? role.status === (statusFilter === "true") : true;

      return matchSearch && matchStatus;
    });
  }, [roles, searchInput, statusFilter]);

  /* For Pagination */
  const currentRole = filteredRole.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredRole.length / itemsPerPage);

  // Fix page overflow
  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages || 1);
    }
  }, [totalPages]);

  /* For Showing records */
  const startItem =
    filteredRole.length === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, filteredRole.length);
  const totalItems = filteredRole.length;

  return (
    <div className="pt-9 pb-7 px-7 mt-18.5 bg-white rounded-lg border border-[#e5e7eb] relative">
      {/* Header */}
      <header className="breadcrumb-header">
        <h1>Role List</h1>

        <button
          className="list-add-button"
          onClick={() => navigate("/role/add")}
        >
          <Plus size={19} />
          Add Role
        </button>
      </header>

      {/* Search */}
      <div className="custom-filter-area">
        <div className="custom-search-area">
          <input
            type="text"
            placeholder="Search role name"
            className="search-input"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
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
      <table className="custom-table department-table">
        <thead>
          <tr>
            <th>
              <div className="custom-datatable-header">
                <p>Role Name</p>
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
          ) : filteredRole.length === 0 ? (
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
                    No role found
                  </p>
                </div>
              </td>
            </tr>
          ) : (
            // Real Data
            currentRole.map((item) => (
              <tr key={item.id}>
                <td>
                  <div className="custom-datatable-cont">
                    <p>{item.role_name}</p>
                  </div>
                </td>
                <td>
                  <div className="custom-datatable-cont">
                    <span
                      className={`px-2 py-1 rounded-full text-[13px] font-medium capitalize ${
                        item.status === true
                          ? "bg-green-100 text-green-600"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {item.status ? "Active" : "Inactive"}
                    </span>
                  </div>
                </td>

                <td>
                  <div className="custom-datatable-cont gap-3">
                    <button
                      onClick={() => navigate(`/role/edit/${item.id}`)}
                      className="text-green-600 hover:text-green-800 cursor-pointer"
                    >
                      <Edit size={19} />
                    </button>

                    <button
                      className="text-red-600 hover:text-red-800 cursor-pointer"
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
      {!loading && filteredRole.length > 0 && (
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
        title="Delete Role"
        message="Are you sure you want to delete this role?"
        onConfirm={handleWarningDelete}
        onCancel={handleCancel}
      />
    </div>
  );
};

export default RoletList;
