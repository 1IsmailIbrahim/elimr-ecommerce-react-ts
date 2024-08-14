import { Outlet } from "react-router-dom";
import Navbar from "../components/utils/Navbar";
import Footer from "@/components/utils/Footer";

const RootLayout = () => {
  return (
    <main>
      <Navbar />
      <div>
        <Outlet />
      </div>
      <Footer />
    </main>
  );
};

export default RootLayout;
