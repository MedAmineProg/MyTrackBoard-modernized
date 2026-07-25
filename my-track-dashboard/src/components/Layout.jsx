import { Outlet } from "react-router-dom";
import Navbar from "../views/Navbar/Navbar";
import Sidebar from "../views/Sidebar/Sidebar";
import Footer from "../views/Footer/Footer";

// Shared shell for all authenticated pages. Replaces every page re-importing
// Navbar/Sidebar/Footer itself; the page content renders in the Outlet.
export default function Layout() {
  return (
    <div className="wrapper">
      <Navbar />
      <Sidebar />
      <div className="content-wrapper">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}
