import ProductPageInfo from "@/components/ProductInfoPage";
import CartPage from "@/pages/Cart";
import { HomePage } from "@/pages/Home";
import RootLayout from "@/pages/Layout";
import PageNotFound from "@/pages/PageNotFound";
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
        <Route path="cart" element={<CartPage />} />
        <Route path="product-info" element={<ProductPageInfo />} />
      </Route>

      {/* Page Not Found */}
      <Route path="*" element={<PageNotFound />} />
    </>
  )
);

export default router;
