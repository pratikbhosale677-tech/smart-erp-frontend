import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import ProtectedRoute from "./components/ProtectedRoute";
import UsersPage from "./pages/UsersPage";
import CompaniesPage from "./pages/CompaniesPage";
import EmployeesPage from "./pages/EmployeesPage";
import DepartmentsPage from "./pages/DepartmentsPage"; // ✅ ADDED

function App() {
    return (
        <BrowserRouter>
            <Routes>

                <Route path="/" element={<LoginPage />}/>

                <Route path="/dashboard" element={
                    <ProtectedRoute>
                        <DashboardPage />
                    </ProtectedRoute>
                } />

                <Route path="/users" element={
                    <ProtectedRoute>
                        <UsersPage />
                    </ProtectedRoute>
                }/>

                <Route path="/companies" element={
                    <ProtectedRoute>
                        <CompaniesPage />
                    </ProtectedRoute>
                } />

                <Route path="/employees" element={
                    <ProtectedRoute>
                        <EmployeesPage />
                    </ProtectedRoute>
                }/>

                {/* ✅ FIX ADDED */}
                <Route path="/departments" element={
                    <ProtectedRoute>
                        <DepartmentsPage />
                    </ProtectedRoute>
                }/>

            </Routes>
        </BrowserRouter>
    );
}

export default App;