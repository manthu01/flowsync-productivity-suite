import { lazy, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { Toaster } from "react-hot-toast";

import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";
import CustomCursor from "./components/CustomCursor";
import PageTransition from "./components/PageTransition";
import { useTheme } from "./context/ThemeContext";
import { getToken, updateStoredUser } from "./services/authService";
import { getProfile } from "./services/profileService";

import Home from "./pages/Home";

// Home loads up front; every other page is its own chunk, fetched on first visit.
// PageTransition holds the Suspense boundary.
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Tasks = lazy(() => import("./pages/Tasks"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Profile = lazy(() => import("./pages/Profile"));
const Friends = lazy(() => import("./pages/Friends"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const Login = lazy(() => import("./pages/Login"));
const Signup = lazy(() => import("./pages/Signup"));
const ForgotPassword = lazy(() => import("./pages/ForgotPassword"));
const ResetPassword = lazy(() => import("./pages/ResetPassword"));
const NotFound = lazy(() => import("./pages/NotFound"));

const PAGE_TITLES = {
  "/": "FlowSync: plan it, forge it, finish it",
  "/about": "About",
  "/contact": "Contact",
  "/tasks": "Tasks",
  "/dashboard": "Dashboard",
  "/profile": "Profile",
  "/friends": "Friends",
  "/admin": "Admin",
  "/login": "Log in",
  "/signup": "Sign up",
  "/forgot-password": "Forgot password",
  "/reset-password": "Reset password",
};

const pageTitle = (pathname) => {
  if (pathname === "/") return PAGE_TITLES["/"];
  const name = PAGE_TITLES[pathname.replace(/\/+$/, "")] || "Not found";
  return `${name} · FlowSync`;
};

const AnimatedRoutes = () => {
  const location = useLocation();

  useEffect(() => {
    document.title = pageTitle(location.pathname);
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route element={<Layout />}>
          <Route
            path="/"
            element={
              <PageTransition>
                <Home />
              </PageTransition>
            }
          />
          <Route
            path="/about"
            element={
              <PageTransition>
                <About />
              </PageTransition>
            }
          />
          <Route
            path="/contact"
            element={
              <PageTransition>
                <Contact />
              </PageTransition>
            }
          />
          <Route
            path="/tasks"
            element={
              <ProtectedRoute>
                <PageTransition>
                  <Tasks />
                </PageTransition>
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <PageTransition>
                  <Dashboard />
                </PageTransition>
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <PageTransition>
                  <Profile />
                </PageTransition>
              </ProtectedRoute>
            }
          />
          <Route
            path="/friends"
            element={
              <ProtectedRoute>
                <PageTransition>
                  <Friends />
                </PageTransition>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <PageTransition>
                  <AdminDashboard />
                </PageTransition>
              </AdminRoute>
            }
          />
          <Route
            path="*"
            element={
              <PageTransition>
                <NotFound />
              </PageTransition>
            }
          />
        </Route>

        <Route
          path="/login"
          element={
            <PageTransition>
              <Login />
            </PageTransition>
          }
        />
        <Route
          path="/signup"
          element={
            <PageTransition>
              <Signup />
            </PageTransition>
          }
        />
        <Route
          path="/forgot-password"
          element={
            <PageTransition>
              <ForgotPassword />
            </PageTransition>
          }
        />
        <Route
          path="/reset-password"
          element={
            <PageTransition>
              <ResetPassword />
            </PageTransition>
          }
        />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  const { theme, setThemeFromServer } = useTheme();
  const isDark = theme === "dark";

  useEffect(() => {
    // On a fresh page load with an existing session, pull the latest profile so the
    // navbar avatar and theme reflect whatever was last saved on another device/tab.
    if (!getToken()) return;

    getProfile()
      .then((profile) => {
        updateStoredUser({
          name: profile.name,
          username: profile.username,
          avatar_url: profile.avatar_url,
          is_admin: profile.is_admin,
        });
        setThemeFromServer(profile.theme);
      })
      .catch(() => {});
  }, [setThemeFromServer]);

  return (
    <BrowserRouter>
      <CustomCursor />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: isDark ? "#0a0a0c" : "#ffffff",
            color: isDark ? "#fff" : "#18181b",
            border: isDark ? "1px solid rgba(255,255,255,0.1)" : "1px solid rgba(0,0,0,0.1)",
            borderRadius: "12px",
            fontSize: "14px",
          },
          success: { iconTheme: { primary: "#22d3ee", secondary: isDark ? "#0a0a0c" : "#ffffff" } },
          error: { iconTheme: { primary: "#f87171", secondary: isDark ? "#0a0a0c" : "#ffffff" } },
        }}
      />
      <AnimatedRoutes />
    </BrowserRouter>
  );
}

export default App;
