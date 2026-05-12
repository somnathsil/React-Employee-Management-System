import { CheckCircle } from "lucide-react";

interface SuccessDialogProps {
  open: boolean;
  onClose: () => void;
}

const SuccessDialog = ({ open, onClose }: SuccessDialogProps) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-xl w-105 p-6 text-center animate-success">
        <CheckCircle size={56} className="mx-auto text-green-600 mb-4" />

        <h2 className="text-xl font-semibold mb-2">
          Password Reset Successful
        </h2>

        <p className="text-gray-600 mb-6">
          Your password has been updated successfully. Please login with your
          new password.
        </p>

        <button
          onClick={onClose}
          className="w-full bg-primary text-white py-2 rounded-lg hover:opacity-90 transition cursor-pointer"
        >
          Go to Login
        </button>
      </div>
    </div>
  );
};

export default SuccessDialog;
