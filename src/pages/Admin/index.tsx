import DashboardOrders from "./Orders";
import DashboardProducts from "./Products";
import DashboardCustomers from "./Customers";
import DashboardCategories from "./Categories";
import { useState } from "react";
import SidebarDashboard from "../../components/admin/SidebarDashboard";
import DashboardAnalytics from "./Analytics";
import DashboardBrands from "./Brands";

const AdminDashboard = () => {
  const [activePage, setActivePage] = useState("products");

  return (
    <SidebarDashboard activePage={activePage} setActivePage={setActivePage}>
      {activePage === "orders" && <DashboardOrders />}
      {activePage === "products" && <DashboardProducts />}
      {activePage === "customers" && <DashboardCustomers />}
      {activePage === "categories" && <DashboardCategories />}
      {activePage === "analytics" && <DashboardAnalytics />}
      {activePage === "brands" && <DashboardBrands />}
    </SidebarDashboard>
  );
};

export default AdminDashboard;
