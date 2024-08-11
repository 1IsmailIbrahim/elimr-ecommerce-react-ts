import { Outlet } from "react-router-dom";

const RootLayout = () => {
  return (
    <div className="admin-layout">
      <div className="">
        <Outlet />
      </div>
    </div>
  );
};

export default RootLayout;
