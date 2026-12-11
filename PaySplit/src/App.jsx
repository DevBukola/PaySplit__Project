import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage/LandingPage";
import AppLayout from "./layouts/AppLayout";
import KYC from "./pages/KYC/KYC";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Pages without the app navbar */}
        <Route path="/" element={<LandingPage />} />

        {/* Pages with the app navbar */}
        <Route element={<AppLayout />}>
          <Route path="/kyc" element={<KYC />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
