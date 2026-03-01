// routes/AppRoutes.jsx
import { Routes, Route } from 'react-router-dom';
import Layout from '../components/Layout';
import Dashboard from '../pages/Dashboard';
import Products from '../pages/Products';
import Stocks from '../pages/Stocks';
import AddProduct from '../pages/Add_pages/AddProduct';
import AddStock from '../pages/Add_pages/AddStock';
import AddPurchase from '../pages/Add_pages/AddPurchase';
import AddInvoice from '../pages/Add_pages/AddInvoice';
import Login from '../components/Login';
import ForgotPassword from '../components/ForgotPassword';
import Purchases from '../pages/Purchases';
import Invoice from '../pages/Invoice';
import Employees from '../pages/Employees';
import EmployeeAttendance from '../pages/EmployeeAttendance';
import Reports from '../pages/Reports';
import Roles from '../pages/Roles';
import ViewAttendance from '../pages/Add_pages/ViewAttendance';
import ViewEmployee from '../pages/Add_pages/ViewEmployee';
import AddRole from '../pages/Add_pages/AddRole';
import AddEmployee from '../pages/Add_pages/AddEmployee';
import Signup from '../components/Signup';
import ProtectedRoute from '../components/ProtectedRoute';

const AppRoutes = () => {
    return (
        <Routes>
            {/* Public routes */}
            <Route path="/" element={<Login />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/sign-up" element={<Signup />} />

            {/* Protected (Layout) routes */}
            {/* <Route element={<ProtectedRoute />}> */}
                <Route path="/" element={<Layout />}>
                    <Route path="dashboard" element={<Dashboard />} />
                    <Route path="products" element={<Products />} />
                    <Route path="products/add" element={<AddProduct />} />
                    <Route path="stock" element={<Stocks />}></Route>
                    <Route path="stock/add" element={<AddStock />}></Route>
                    <Route path="purchases" element={<Purchases />}></Route>
                    <Route path="purchases/add" element={<AddPurchase />}></Route>
                    <Route path="invoices" element={<Invoice />}></Route>
                    <Route path="invoices/add" element={<AddInvoice />}></Route>
                    <Route path="employee" element={<Employees />}></Route>
                    <Route path="employee/view" element={<ViewEmployee />}></Route>
                    <Route path="attendance" element={<EmployeeAttendance />}></Route>
                    <Route path="attendance/view" element={<ViewAttendance />}></Route>
                    <Route path="reports" element={<Reports />}></Route>
                    <Route path="roles" element={<Roles />}></Route>
                    <Route path="roles/add" element={<AddRole />}></Route>
                    <Route path="employee/add" element={<AddEmployee />}></Route>
                </Route>
            {/* </Route> */}
        </Routes>
    );
};

export default AppRoutes;