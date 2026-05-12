import { Outlet } from "react-router-dom";

const AuthLayout = () => {
  return (
    <div className="auth-outer relative h-screen grid place-items-center">
      <div className="auth-inner size-full bg-white">
        <div className="auth-formbox h-full gap-x-16 flex items-center justify-center">
          <figure className="auth-left-block w-[54%] pl-4 grid place-items-center">
            <img src="/images/auth-left-image.png" alt="" />
          </figure>
          <div className="auth-form-block w-[46%] h-full grid place-items-center pt-10 pb-3 bg-primary">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
