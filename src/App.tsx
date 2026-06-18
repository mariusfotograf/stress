import { BrowserRouter as Router, Routes, Route, Outlet } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Home } from "@/pages/Home";
import { Login } from "@/pages/Login";
import { Register } from "@/pages/Register";
import { CoupleDashboard } from "@/pages/CoupleDashboard";
import { VendorDashboard } from "@/pages/VendorDashboard";
import { AdminDashboard } from "@/pages/AdminDashboard";
import { WeddingSite } from "@/pages/WeddingSite";

function RootLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route index element={<Home />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />

          {/* Private routes (will need auth guards later) */}
          <Route path="dashboard/couple" element={<CoupleDashboard />} />
          <Route path="dashboard/vendor" element={<VendorDashboard />} />
          <Route path="dashboard/admin" element={<AdminDashboard />} />
        </Route>

        {/* Public site layout without header/footer */}
        <Route path="/nunta/:slug" element={<WeddingSite />} />
      </Routes>
    </Router>
  );
}

export default App;
