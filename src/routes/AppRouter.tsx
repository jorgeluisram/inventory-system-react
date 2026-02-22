import { BrowserRouter, Routes, Route } from "react-router-dom";

 import Login from "../pages/auth/Login";

import DashboardPage from "../pages/dashboard/DashboardPage";
import InventoryPage from "../pages/inventory/InventoryPage";
import CategoriesPage from "../pages/categories/CategoriesPage";
import MovementsPage from "../pages/movements/MovementsPage";
import ReportsPage from "../pages/reports/ReportsPage";

const AppRouter = () => {

  return (

    <BrowserRouter>

      <Routes>

        {/* Login */}
       {  <Route path="/login" element={<Login />} /> }

        {/* Sistema */}
        <Route path="/" element={<DashboardPage />} />
        <Route path="/inventory" element={<InventoryPage />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/movements" element={<MovementsPage />} />
        <Route path="/reports" element={<ReportsPage />} />

      </Routes>

    </BrowserRouter>

  );

};

export default AppRouter;