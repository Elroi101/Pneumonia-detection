import "./App.css";
import { Routes, Route, Navigate } from "react-router-dom";
import Hero from "./Hero";
import Mission from "./Mission";
import HowIt from "./HowIt";
import Tech from "./Tech";
import Performance from "./Performance";
import Footer from "./Footer";
import Header from "./Header";
import SignInPage from "./components/SignInPage";
import Dashboard from "./components/Dashboard";
import PredictionPage from "./Prediction_page";
import Contactpage from "./Contactpage";

function App() {
  const ProtectedRoute = ({ children }) => {
    const isAuthenticated = localStorage.getItem("isAuthenticated");
    if (!isAuthenticated) {
      return <Navigate to="/signin" replace />;
    }
    return children;
  };

  return (
    <Routes>
      {/* Home page - shows all landing page components */}
      <Route
        path="/"
        element={
          <>
            <Header />
            <Hero />
            <Mission />
            <HowIt />
            <Tech />
            <Performance />
            <Contactpage />
            <Footer />
          </>
        }
      />

      {/* Sign in page */}
      <Route path="/signin" element={<SignInPage />} />

      {/* Dashboard page - protected */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      {/* Prediction page - protected (NEW) */}
      <Route
        path="/predict"
        element={
          <ProtectedRoute>
            <PredictionPage />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
