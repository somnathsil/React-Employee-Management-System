import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();

  const user =
    JSON.parse(localStorage.getItem("authUser") || "null") ||
    JSON.parse(sessionStorage.getItem("authUser") || "null");

  const handleGoHome = () => {
    if (user) {
      navigate("/dashboard");
    } else {
      navigate("/login");
    }
  };

  return (
    <div className="h-screen flex flex-col items-center justify-center text-center">
      <h1 className="text-9xl font-bold text-red-500">404</h1>
      <p className="text-xl mt-4">
        Oops! The page you are looking for is not here.
      </p>

      <button
        onClick={handleGoHome}
        className="mt-7 px-5 py-3 bg-blue-500 hover:bg-blue-700 text-white rounded cursor-pointer transition-all duration-300 ease-in-out"
      >
        Back to Home
      </button>
    </div>
  );
};
0;

export default NotFound;
