import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import "./App.css";

import { Dashboard } from "./components/Dashboard/Dashboard";
import { Navbar } from "./components/Navbar/Navbar";
import { PatientContextProvider } from "./context/PatientContextProvider";
import { PatientInfo } from "./components/PatientInfo/PatientInfo";
import { PatientDetails } from "./components/PatientDetails/PatientDetails";
import { Overview } from "./components/Overview/Overview";
import { AddPatient } from "./components/Forms/AddPatient";
import { ToastContainer } from "react-toastify";
import { Schedule } from "./components/Schedule/Schedule";
import { AppointmentForm } from "./components/Forms/AppointmentForm";
import { Login } from "./components/Login/Login";
import { ProtectedRoute } from "./components/ProtectedRoute/ProtectedRoute";
import { AuthContextProvider } from "./context/AuthContextProvider";
import { useAuth } from "./hooks/useAuth";
import { Registration } from "./components/Registeration/Registeration";
import { Loader } from "./components/Loader/Loader";
import Footer from "./components/Footer/Footer";
import { Billing } from "./components/Billing/Billing";
import { Payments } from "./components/Payments/Payments";
import { Invoice } from "./components/Invoice/Invoice";

function AppContent() {
  const { user, loading } = useAuth();

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      {user && <Navbar />}

      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route
          path="/login"
          element={user ? <Navigate to="/overview" replace /> : <Login />}
        />

        <Route path="/register" element={<Registration />} />

        <Route
          path="/overview"
          element={
            <ProtectedRoute>
              <Overview />
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/patientInfo"
          element={
            <ProtectedRoute>
              <PatientInfo />
            </ProtectedRoute>
          }
        />

        <Route
          path="/patientDetails/:id"
          element={
            <ProtectedRoute>
              <PatientDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/addPatient"
          element={
            <ProtectedRoute>
              <AddPatient />
            </ProtectedRoute>
          }
        />

        <Route
          path="/schedule"
          element={
            <ProtectedRoute>
              <Schedule />
            </ProtectedRoute>
          }
        />

        <Route
          path="/appointment"
          element={
            <ProtectedRoute>
              <AppointmentForm />
            </ProtectedRoute>
          }
        />

        <Route
          path="/billing"
          element={
            <ProtectedRoute>
              <Billing />
            </ProtectedRoute>
          }
        />
        <Route
          path="/payments"
          element={
            <ProtectedRoute>
              <Payments />
            </ProtectedRoute>
          }
        />
        <Route
          path="/create-invoice"
          element={
            <ProtectedRoute>
              <Invoice />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>

      {user && <Footer />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthContextProvider>
        <PatientContextProvider>
          <AppContent />
        </PatientContextProvider>
      </AuthContextProvider>

      <ToastContainer />
    </BrowserRouter>
  );
}

export default App;
