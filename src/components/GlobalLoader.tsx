import { useSelector } from "react-redux";
import type { RootState } from "../store";

const GlobalLoader = () => {
  const { loading } = useSelector((state: RootState) => state.loader);

  if (!loading) return null;

  return (
    <div className="fixed top-0 left-0 w-full z-[9999]">
      <div className="loader-bar"></div>
    </div>
  );
};

export default GlobalLoader;
