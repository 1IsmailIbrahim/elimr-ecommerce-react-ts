import ProductPageInfo from "@/components/ProductInfoPage";
import CartPage from "@/pages/Cart";
import Dashboard from "@/pages/dashboard";
import AdminLayout from "@/pages/dashboard/AdminLayout";
import { HomePage } from "@/pages/Home";
import RootLayout from "@/pages/Layout";
import PageNotFound from "@/pages/PageNotFound";
import ProductPage from "@/pages/Product";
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
