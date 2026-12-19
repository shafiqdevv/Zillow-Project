import { Route, Routes, useLocation, Navigate } from "react-router-dom";

// Admin
import AdminLayout from "./admin/layouts/AdminLayout";
import Dashboard from "./admin/pages/Dashboard";
import Properties from "./admin/pages/Properties";
import AddProperty from "./admin/pages/AddProperty";
import AdminLogin from "./admin/pages/AdminLogin";
import EditProperty from "./admin/pages/EditProperty";
import Inquiries from "./admin/pages/Inquiries";
import Settings from "./admin/pages/Settings";
import Users from "./admin/pages/Users";
import Tags from "./admin/pages/Tags";
import ProtectedRoute from "./admin/components/ProtectedRoute";

// Shared Components
import SideBar from "./components/common/SideBar";
import NavBar from "./components/navbar/NavBar";

// Pages
import HomePage from "./pages/home/HomePage";
import PropertiesPage from "./pages/propertiesPage/PropertiesPage";
import FindLocalAgent from "./pages/FindLocalAgent";
import FindAnAgentPage from "./pages/FindAnAgent/FindAnAgentPage";
import Login from "./pages/Login";
import UpdatePage from "./pages/UpdatePage";
import Favorites from "./pages/FavoritesPage";
import Plan from "./pages/plan/Plan";
import Inbox from "./pages/Inbox";
import MortgagePage from "./pages/MortgagePage/MortgagePage";
import SeeYourOptionPage from "./pages/seeYourOption/SeeYourOption";
import PartnerWithZillow from "./pages/PartnerWithZillow/PartnerWithZillow";

function AppLayout({ children, fillScreen = false }) {
  return (
    <div
      className={`flex flex-col lg:flex-row ${
        fillScreen
          ? "lg:h-[calc(100dvh-5.75rem)] min-h-0 lg:overflow-hidden"
          : "min-h-screen"
      }`}
    >
      <aside className="hidden w-23 shrink-0 lg:block">
        <div
          className={`sticky top-0 ${
            fillScreen ? "h-full overflow-hidden" : "h-screen"
          }`}
        >
          <SideBar />
        </div>
      </aside>

      <main
        className={`min-w-0 flex-1 ${
          fillScreen ? "flex h-full min-h-0 flex-col lg:overflow-hidden" : ""
        }`}
      >
        {children}
      </main>

      <aside className="fixed bottom-0 left-0 z-50 w-full lg:hidden">
        <SideBar />
      </aside>
    </div>
  );
}

function App() {
  const location = useLocation();
  const hideNavbar =
    location.pathname === "/login" || location.pathname.startsWith("/admin");
  return (
    <div className="min-h-screen">
      {!hideNavbar && <NavBar />}
      <Routes>
        <Route
          path="/"
          element={
            <AppLayout>
              <HomePage />
            </AppLayout>
          }
        />

        <Route
          path="/search"
          element={
            <AppLayout fillScreen>
              <PropertiesPage />
            </AppLayout>
          }
        />

        <Route path="/findALocalAgent" element={<FindLocalAgent />} />

        <Route
          path="/findAnAgent"
          element={
            <AppLayout>
              <FindAnAgentPage />
            </AppLayout>
          }
        />

        <Route path="/login" element={<Login />} />

        <Route
          path="/updatePage"
          element={
            <AppLayout>
              <UpdatePage />
            </AppLayout>
          }
        />

        <Route
          path="/favoritesPage"
          element={
            <AppLayout>
              <Favorites />
            </AppLayout>
          }
        />

        <Route
          path="/plan"
          element={
            <AppLayout>
              <Plan />
            </AppLayout>
          }
        />

        <Route
          path="/inbox"
          element={
            <AppLayout>
              <Inbox />
            </AppLayout>
          }
        />

        <Route
          path="/getAMortgage"
          element={
            <AppLayout>
              <MortgagePage />
            </AppLayout>
          }
        />

        <Route
          path="/seeYourOption"
          element={
            <AppLayout>
              <SeeYourOptionPage />
            </AppLayout>
          }
        />

        {/* Partner With Zillow */}
        <Route
          path="/partnerWithZillow"
          element={
            <AppLayout>
              <PartnerWithZillow />
            </AppLayout>
          }
        />
        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<ProtectedRoute />}>
          <Route element={<AdminLayout />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="properties" element={<Properties />} />
            <Route path="add-property" element={<AddProperty />} />
            <Route path="edit-property/:id" element={<EditProperty />} />
            <Route path="inquiries" element={<Inquiries />} />
            <Route path="users" element={<Users />} />
            <Route path="settings" element={<Settings />} />
            <Route path="tags" element={<Tags />} />
          </Route>
        </Route>
      </Routes>
    </div>
  );
}

export default App;
