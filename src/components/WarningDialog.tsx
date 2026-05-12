import { X } from "lucide-react";

interface WarningDialogProps {
  isOpen: boolean;
  title?: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

const WarningDialog = ({
  isOpen,
  title = "Confirm Action",
  message,
  onConfirm,
  onCancel,
}: WarningDialogProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-130 py-10 p-6 shadow-lg relative animate-success">
        {/* Close Icon */}
        <button
          onClick={onCancel}
          className="absolute top-3 right-3 text-gray-500 hover:text-black cursor-pointer"
        >
          <X size={20} />
        </button>

        {/* Icon */}
        <div className="flex justify-center mb-4">
          <div className="bg-red-100 text-red-600 p-4 px-4 rounded-full text-xl">
            ⚠️
          </div>
        </div>

        {/* Title */}
        <h2 className="text-xl font-semibold text-secondary text-center mb-2">
          {title}
        </h2>

        {/* Message */}
        <p className="text-lg text-black-200 text-center mb-8">{message}</p>

        {/* Buttons */}
        <div className="flex justify-center gap-4">
          <button
            onClick={onCancel}
            className="px-8 py-3 border border-secondary rounded-md text-secondary hover:text-white hover:bg-secondary text-base cursor-pointer transition-all duration-200 ease-in-out"
          >
            No
          </button>

          <button
            onClick={onConfirm}
            className="px-8 py-3 bg-red-600 text-white rounded-md hover:bg-red-700 text-base cursor-pointer transition-all duration-200 ease-in-out"
          >
            Yes
          </button>
        </div>
      </div>
    </div>
  );
};

export default WarningDialog;
