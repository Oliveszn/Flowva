import { Outlet } from "react-router-dom";

const AuthLayout = () => {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-purple-600 to-indigo-700 flex items-center justify-center">
      <Outlet />
    </div>
  );
};

export default AuthLayout;
