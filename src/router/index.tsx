import CartPage from "@/pages/Cart/Cart";
import HomePage from "@/pages";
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
import Dashboard from "@/pages/Dashboard/Home";
const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      {/* Root Layout */}
      <Route path="/" element={<RootLayout />}>
        <Route index element={<HomePage />} />
        <Route path="products" element={<ProductPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="product/:id" element={<ProductPageInfo />} />
        <Route path="profile" element={<UserProfile />} />
      </Route>
      <Route path="/dashboard" element={<Dashboard />} />

      {/* Page Not Found */}
      <Route path="*" element={<PageNotFound />} />
    </>
  )
);

export default router;
