import CartPage from "@/pages/Cart/Cart";
import Dashboard from "@/pages/Dashboard";
import AdminLayout from "@/pages/Dashboard/AdminLayout";
import { HomePage } from "@/pages/Home";
import RootLayout from "@/pages/Layout";
import PageNotFound from "@/pages/PageNotFound";
import ProductPage from "@/pages/Products/Product";
import ProductPageInfo from "@/pages/Products/ProductInfoPage";
import UserProfile from "@/pages/User/UserProfile";
import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
} from "react-router-dom";
const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      {/* Root Layout */}
      <Route path="/" element={<RootLayout />}>
        <Route index element={<HomePage />} />
        <Route path="products" element={<ProductPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="product-info" element={<ProductPageInfo />} />
        <Route path="profile" element={<UserProfile />} />
      </Route>
      <Route path="/dashboard" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
      </Route>
      {/* Page Not Found */}
      <Route path="*" element={<PageNotFound />} />
    </>
  )
);

export default router;
