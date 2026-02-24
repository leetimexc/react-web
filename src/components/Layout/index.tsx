import React from "react";
import { Outlet } from "react-router-dom";
import Header from "../Header/index.tsx";
import Footer from "../Footer/index.tsx";
import BackToTop from "../BackToTop/index.tsx";
// import "./index.css";

const Layout: React.FC = () => {
  return (
    <div className="layout">
      <Header />
      <div className="layout-body">
        <div className="layout-content">
          <Outlet />
        </div>
      </div>
      <Footer />
      <BackToTop />
    </div>
  );
};

export default Layout;
