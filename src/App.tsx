import { useEffect } from "react";
import { router } from "./router/createRouteConfig";
import { useNavigate, useRoutes, useLocation } from "react-router-dom";
import useLocationChange from "./router/useLocationChange";
import routerListener from "./router/routerListener";
import "./style/index.css";

const App = function () {
  const elements = useRoutes(router);
  const navigate = useNavigate();
  const location = useLocation();

  // 路由变化时滚动到顶部
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]); // 监听路径变化

  useLocationChange((to, from) => {
    routerListener(navigate, to, from);
  });
  return elements;
};

export default App;
