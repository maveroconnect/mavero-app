import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginScreen from "./pages/Login";
import ForgetPassword from "./pages/Forget"
import SignupScreen from "./pages/Register";
import BottomTab from "./components/Tab";
import HomeScreen from "./pages/Home";
import HistoryScreen from "./pages/History";
import ProfileScreen from "./pages/Profile";
import CreateOrderScreen from "./pages/CreateOrder";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth Routes */}
        <Route path="/" element={<LoginScreen />} />
        <Route path="/login" element={<LoginScreen />} />
        <Route path="/register" element={<SignupScreen />} />
        <Route path="/forget" element={<ForgetPassword />} />

        {/* Main Application Routes inside Bottom Tab Layout */}
        <Route element={<BottomTab />}>
          <Route path="/home" element={<HomeScreen />} />
          <Route path="/history" element={<HistoryScreen />} />
          <Route path="/profile" element={<ProfileScreen />} />
          <Route path="/create" element={<CreateOrderScreen />} />
        </Route>

        {/* Fallback redirect */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;