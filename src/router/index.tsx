import CartPage from "@/pages/Cart/Cart";
import HomePage from "@/pages";
import RootLayout from "@/pages/Layout";
import PageNotFound from "@/pages/PageNotFound";
import ProductPage from "@/pages/Products/Product";
import ProductPageInfo from "@/pages/Products/ProductInfoPage";
import UserProfile from "@/pages/User/UserProfile";
import PersonalInformation from "@/pages/User/PersonalInformation";
import ShippingAddress from "@/pages/User/ShippingAddress";
import PaymentMethods from "@/pages/User/PaymentMethods";
import OrderHistory from "@/pages/User/OrderHistory";
import Wishlist from "@/pages/User/Wishlist";
import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
} from "react-router-dom";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import LoginPage from "@/pages/Auth/LoginPage";
import RegisterPage from "@/pages/Auth/RegisterPage";
import AllCategoryPage from "@/pages/Category/AllCategory";
import AllBrands from "@/pages/brands/AllBrands";
import AdminDashboard from "@/pages/Admin";
import AdminLayout from "@/pages/Admin/AdminLayout";
import ProductsByCategory from "@/pages/Products/ProductsByCategory";
import ProductsByBrand from "@/pages/Products/ProductsByBrand";
import OrderPage from "@/pages/Cart/OrderPage";

const storedUser = localStorage.getItem("user");
const user = storedUser ? JSON.parse(storedUser) : null;
const token = localStorage.getItem("token") ? true : false;
const isAdmin = user?.role === "admin";
const isAuthenticated = !!user;

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      {/* Root Layout */}
      <Route path="/" element={<RootLayout />}>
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
            <ProtectedRoute
              isAllowed={isAuthenticated && !isAdmin}
              redirectPath="/"
            >
              <UserProfile />
            </ProtectedRoute>
          }
        >
          <Route index element={<PersonalInformation />} />
          <Route path="shipping" element={<ShippingAddress />} />
          <Route path="payment" element={<PaymentMethods />} />
          <Route path="order-history" element={<OrderHistory />} />
          <Route path="wishlist" element={<Wishlist />} />
        </Route>
        <Route path="register" element={<RegisterPage />} />
        <Route
          path="login"
          element={
            <ProtectedRoute isAllowed={!token} redirectPath="/">
              <LoginPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/cart"
          element={
            <ProtectedRoute
              isAllowed={isAuthenticated && !isAdmin}
              redirectPath="/"
            >
              <CartPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/order"
          element={
            <ProtectedRoute
              isAllowed={isAuthenticated && !isAdmin}
              redirectPath="/"
            >
              <OrderPage />
            </ProtectedRoute>
          }
        />
      </Route>
      {/* Admin Routes */}
      <Route path="/dashboard" element={<AdminLayout />}>
        <Route
          index
          element={
            <ProtectedRoute
              isAllowed={isAuthenticated && isAdmin}
              redirectPath="/"
            >
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
      </Route>
      {/* Page Not Found */}
      <Route path="*" element={<PageNotFound />} />
    </>
  )
);

export default router;
