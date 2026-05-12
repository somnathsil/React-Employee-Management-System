import GlobalLoader from "./components/GlobalLoader";
import AppRoutes from "./routes/AppRoutes";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <>
      <GlobalLoader />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 5000,
          style: {
            fontSize: "14px",
          },
        }}
      />
      <AppRoutes />
    </>
  );
}

export default App;
