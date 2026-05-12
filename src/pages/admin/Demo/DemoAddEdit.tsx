import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const DepartmentAddEdit = () => {
  const navigate = useNavigate();

  return (
    <div className="pt-9 pb-7 px-7 mt-18.5 bg-white rounded-lg border border-[#e5e7eb] relative">
      {/* Header */}
      <header className="breadcrumb-header">
        <hgroup className="flex items-center gap-x-4">
          <a
            className="size-8 rounded bg-gray-100 hover:bg-black-100 flex items-center justify-center cursor-pointer transition duration-300 ease-in-out"
            onClick={() => navigate("/department/list")}
          >
            <ChevronLeft size={19} className="text-white" />
          </a>
          <h1>Add Department</h1>
        </hgroup>
      </header>
      <form className="form-area grid grid-cols-2 gap-x-7">
        <div className="form-group">
          <label htmlFor="" className="form-label">
            Department Name
          </label>
          <input
            type="text"
            className="formcontrol"
            placeholder="Enter Your Department Name"
          />
        </div>
        <div className="form-group">
          <label htmlFor="" className="form-label">
            Status
          </label>
          <label className="custom-switch">
            <input type="checkbox" checked />
            <span className="slider round"></span>
          </label>
        </div>
        <div className="form-button-block col-span-2">
          <button className="btn-secondary">Cancel</button>
          <button className="btn-primary">Save</button>
        </div>
      </form>
    </div>
  );
};

export default DepartmentAddEdit;
