import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from '../pages/pages/auth/Login';
import InventoryPage from '../pages/inventory/InventoryPage';
const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" />} />
        <Route path="/dashboard" element={<h1>Dashboard</h1>} />
   
        <Route path="/login" element={<Login />} />
        <Route path="/inventory" element={<InventoryPage />} />

      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
