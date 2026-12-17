import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage/LandingPage";
import AppLayout from "./layouts/AppLayout";
import KYC from "./pages/KYC/KYC";
import Dashboard from "./pages/Dashboard/Dashboard";
import Transactions from "./pages/Transactions/Transactions";
import Destinations from "./pages/Destinations/Destinations";
import WalletDetail from "./pages/WalletDetail/WalletDetail";
import SplitRules from "./pages/SplitRules/SplitRules";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Pages without the app navbar */}
        <Route path="/" element={<LandingPage />} />

        {/* Pages with the app navbar */}
        <Route element={<AppLayout />}>
          <Route path="/kyc" element={<KYC />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/destinations/wallets/:id" element={<WalletDetail />} />
          <Route path="/split_rules" element={<SplitRules />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
