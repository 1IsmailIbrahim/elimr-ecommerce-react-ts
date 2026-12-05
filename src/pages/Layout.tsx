import { Outlet, ScrollRestoration } from "react-router-dom";
import Navbar from "@/components/utils/Navbar";
import Footer from "@/components/utils/Footer";

const RootLayout = () => {
  return (
    <div className="flex min-h-dvh flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  );
};

export default RootLayout;
