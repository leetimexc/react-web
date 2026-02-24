import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

const Header: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="layout-header">
      <div className="header-top">
        <span className="header-search">搜索</span>
      </div>
      <div className="header-main">
        <div className="header-logo" onClick={() => navigate("/")}>
          LOGO
        </div>
        <nav className="header-nav">
          <span
            className={`nav-item ${isActive("/") ? "active" : ""}`}
            onClick={() => navigate("/")}
          >
            首页
          </span>
          <span
            className={`nav-item ${isActive("/live") ? "active" : ""}`}
            onClick={() => navigate("/live")}
          >
            直播
          </span>
          <span
            className={`nav-item ${isActive("/media") ? "active" : ""}`}
            onClick={() => navigate("/media")}
          >
            媒资库
          </span>
          <span
            className={`nav-item ${isActive("/shop") ? "active" : ""}`}
            onClick={() => navigate("/shop")}
          >
            商城
          </span>
          <span
            className={`nav-item ${isActive("/demo") ? "active" : ""}`}
            onClick={() => navigate("/demo")}
          >
            Demo
          </span>
        </nav>
      </div>
    </header>
  );
};

export default Header;
