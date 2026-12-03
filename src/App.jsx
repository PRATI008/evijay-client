import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import ClientLayout from './layouts/ClientLayout';
import LoginPage from './pages/LoginPage';
import ClientDashboard from './pages/ClientDashboard';
import {
  ClientProfile, ClientCampaigns, ClientVehicles, ClientGps,
  ClientReports, ClientInvoices, ClientPayments, ClientSupport
} from './pages/ClientPages';

function Protected({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/client" element={<Protected><ClientLayout /></Protected>}>
            <Route index element={<ClientDashboard />} />
            <Route path="profile" element={<ClientProfile />} />
            <Route path="campaigns" element={<ClientCampaigns />} />
            <Route path="vehicles" element={<ClientVehicles />} />
            <Route path="gps" element={<ClientGps />} />
            <Route path="reports" element={<ClientReports />} />
            <Route path="invoices" element={<ClientInvoices />} />
            <Route path="payments" element={<ClientPayments />} />
            <Route path="support" element={<ClientSupport />} />
          </Route>
          <Route path="*" element={<Navigate to="/client" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

