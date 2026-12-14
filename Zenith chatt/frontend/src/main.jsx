import { useEffect, useMemo } from "react";
import { createRoot } from "react-dom/client";
import DashboardPage from "./components/DashboardPage.jsx";
import LandingPage from "./components/LandingPage.jsx";
import LoginPage from "./components/LoginPage.jsx";
import RegisterPage from "./components/RegisterPage.jsx";
import SettingsPage from "./components/SettingsPage.jsx";
import { getScreenName } from "./routes.js";
import { wakeApi } from "./services/api.js";
import "./style.css";
import "./antigravity.css";

const screens = {
  dashboard: { bodyClass: "", component: DashboardPage },
  landing: { bodyClass: "landing-body", component: LandingPage },
  login: {
    bodyClass: "auth-body register-body login-body",
    component: LoginPage,
  },
  register: { bodyClass: "auth-body register-body", component: RegisterPage },
  settings: { bodyClass: "auth-body", component: SettingsPage },
};

function App() {
  const screenName = useMemo(
    () =>
      getScreenName(
        window.location.pathname,
        Boolean(localStorage.getItem("user_id")),
      ),
    [],
  );
  const { bodyClass, component: Page } = screens[screenName];

  useEffect(() => {
    document.body.className = bodyClass;
    wakeApi();
    return () => {
      document.body.className = "";
    };
  }, [bodyClass]);

  return <Page />;
}

createRoot(document.getElementById("root")).render(<App />);
