import { useNavigate } from "react-router-dom";

const Forbidden = () => {
  const navigate = useNavigate();

  const handleGoHome = () => {
    const user =
      JSON.parse(localStorage.getItem("authUser") || "null") ||
      JSON.parse(sessionStorage.getItem("authUser") || "null");

    navigate(user ? "/dashboard" : "/login");
  };

  return (
    <div className="h-screen flex flex-col items-center justify-center text-center">
      <h1 className="text-9xl font-bold text-red-500">403</h1>
      <p className="text-xl mt-4">Access Denied</p>

      <div className="flex gap-4 mt-7">
        <button
          onClick={handleGoHome}
          className="mt-3 px-5 py-3 bg-blue-500 hover:bg-blue-700 text-white rounded cursor-pointer transition-all duration-300 ease-in-out"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default Forbidden;
