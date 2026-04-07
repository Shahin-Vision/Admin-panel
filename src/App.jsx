import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Leads from "./pages/Leads/activity/Leads";
import LeadsProfile from "./pages/Leads/activity/LeadsProfile";
import ProtectedRoute from "./routes/ProtectedRoute";
import ForgotPassword from "./pages/ForgotPassword";
import Deals from "./pages/Deals/Deals";
import DealDetails from "./pages/Deals/DealDetails";
import Tickets from "./pages/Tickets/Tickets"
import TicketDetails from "./components/TicketDetails";
import Profile from "./pages/Profile";
import Companies from "./pages/Companies/Companies";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/leads"
          element={
            <ProtectedRoute>
              <Leads />
            </ProtectedRoute>
          }
        />
        <Route
          path="/leads/:id"
          element={
            <ProtectedRoute>
              <LeadsProfile />
            </ProtectedRoute>
          }
        />
        <Route 
          path="/deals" 
          element={
            <ProtectedRoute>
              <Deals />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/deals/:id" 
          element={
            <ProtectedRoute>
              <DealDetails />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/companies" 
          element={
            <ProtectedRoute>
              <Companies />
            </ProtectedRoute>
          } 
        />
        <Route
          path="/tickets"
          element={
            <ProtectedRoute>
              <Tickets />
            </ProtectedRoute>
          }
        />
        <Route
          path="/tickets/:id"
          element={
            <ProtectedRoute>
              <TicketDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Routes>
    </BrowserRouter>
  );
}
