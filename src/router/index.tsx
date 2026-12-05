import { Route, createBrowserRouter, createRoutesFromElements } from "react-router-dom";
import RootLayout from "@/pages/Layout";
import HomePage from "@/pages";
import PageNotFound from "@/pages/PageNotFound";
import ProductPage from "@/pages/Products/Product";
import ProductPageInfo from "@/pages/Products/ProductInfoPage";
import ProductsByCategory from "@/pages/Products/ProductsByCategory";
import ProductsByBrand from "@/pages/Products/ProductsByBrand";
import AllCategoryPage from "@/pages/Category/AllCategory";
import AllBrands from "@/pages/brands/AllBrands";
import CartPage from "@/pages/Cart/Cart";
import OrderPage from "@/pages/Cart/OrderPage";
import UserProfile from "@/pages/User/UserProfile";
import PersonalInformation from "@/pages/User/PersonalInformation";
import ShippingAddress from "@/pages/User/ShippingAddress";
import OrderHistory from "@/pages/User/OrderHistory";
import Wishlist from "@/pages/User/Wishlist";
import LoginPage from "@/pages/Auth/LoginPage";
import RegisterPage from "@/pages/Auth/RegisterPage";
import AdminLayout from "@/pages/Admin/AdminLayout";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import ErrorHandler from "@/components/errors/ErrorHandler";

// admin screens load on demand
const admin = (load: () => Promise<{ default: React.ComponentType }>) => async () => ({ Component: (await load()).default });

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path="/" element={<RootLayout />} errorElement={<ErrorHandler />}>
        <Route index element={<HomePage />} />
        <Route path="products" element={<ProductPage />} />
        <Route path="product/:id" element={<ProductPageInfo />} />
        <Route path="category/:id" element={<ProductsByCategory />} />
        <Route path="brand/:id" element={<ProductsByBrand />} />
        <Route path="categories" element={<AllCategoryPage />} />
        <Route path="brands" element={<AllBrands />} />
        <Route
          path="profile"
          element={
            <ProtectedRoute allow="customer">
              <UserProfile />
            </ProtectedRoute>
          }
        >
          <Route index element={<PersonalInformation />} />
          <Route path="shipping" element={<ShippingAddress />} />
          <Route path="order-history" element={<OrderHistory />} />
          <Route path="wishlist" element={<Wishlist />} />
        </Route>
        <Route
          path="login"
          element={
            <ProtectedRoute allow="guest">
              <LoginPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="register"
          element={
            <ProtectedRoute allow="guest">
              <RegisterPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="cart"
          element={
            <ProtectedRoute allow="customer">
              <CartPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="order"
          element={
            <ProtectedRoute allow="customer">
              <OrderPage />
            </ProtectedRoute>
          }
        />
      </Route>
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute allow="admin">
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index lazy={admin(() => import("@/pages/Admin"))} />
        <Route path="orders" lazy={admin(() => import("@/pages/Admin/Orders"))} />
        <Route path="products" lazy={admin(() => import("@/pages/Admin/Products"))} />
        <Route path="categories" lazy={admin(() => import("@/pages/Admin/Categories"))} />
        <Route path="brands" lazy={admin(() => import("@/pages/Admin/Brands"))} />
        <Route path="customers" lazy={admin(() => import("@/pages/Admin/Customers"))} />
      </Route>
      <Route path="*" element={<PageNotFound />} />
    </>
  )
);

export default router;
