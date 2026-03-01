import { NavLink } from 'react-router-dom';
import clsx from 'clsx'; // install if not present: npm i clsx
import DashboardIcon from '@mui/icons-material/Dashboard';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import AttachMoneyOutlinedIcon from '@mui/icons-material/AttachMoneyOutlined';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import GroupOutlinedIcon from '@mui/icons-material/GroupOutlined';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import HowToRegOutlinedIcon from '@mui/icons-material/HowToRegOutlined';
import ManageAccountsOutlinedIcon from '@mui/icons-material/ManageAccountsOutlined';
import AssessmentOutlinedIcon from '@mui/icons-material/AssessmentOutlined';
import { useTranslation } from "react-i18next";

const Sidebar = ({ collapsed }) => {
    const { t } = useTranslation();
    const linkClass = ({ isActive }) =>
        clsx(
            'flex items-center gap-3 px-4 py-2 hover:bg-[#4188F2]',
            isActive ? 'border-l-4 border-[#ffffff] bg-[#4188F2]' : '',
            collapsed ? 'justify-center' : ''
        );

    return (
        <aside className={clsx(
            'bg-[#116AEF] text-white h-full transition-all duration-300  flex-shrink-0',
            collapsed ? 'w-[60px] items-center' : 'w-64'
        )}>
            <div className="px-2 py-4 font-bold text-xl mb-5 border-b-2 border-[#ffffff]">Logo</div>
            <nav className="flex flex-col gap-2 text-sm blue-scroll h-[calc(100vh-83px)] overflow-x-hidden overflow-y-auto">
                {/* <div className={clsx(
                    'text-1xl', collapsed ? 'px-2' : 'px-4'
                )}>
                    MENU
                </div> */}
                <NavLink to="/dashboard" className={linkClass}>
                    <DashboardIcon fontSize="small" />
                    {!collapsed && t('dashboard')}
                </NavLink>
                {/* <div className={clsx(
                    'text-1xl', collapsed ? 'px-2' : 'px-4'
                )}>
                    PAGES
                </div> */}
                <NavLink to="/products" className={linkClass}>
                    <ShoppingBagOutlinedIcon fontSize="small" />
                    {!collapsed && t('products')}
                </NavLink>

                <NavLink to="/stock" className={linkClass}>
                    <ShoppingCartOutlinedIcon fontSize="small" />
                    {!collapsed && t('stock')}
                </NavLink>

                <NavLink to="/purchases" className={linkClass}>
                    <AttachMoneyOutlinedIcon fontSize="small" />
                    {!collapsed && t('purchase')}
                </NavLink>

                <NavLink to="/invoices" className={linkClass}>
                    <DescriptionOutlinedIcon fontSize="small" />
                    {!collapsed && t('invoices')}
                </NavLink>

                <NavLink to="/employee" className={linkClass}>
                    <GroupOutlinedIcon fontSize="small" />
                    {!collapsed && t('employees')}
                </NavLink>

                <NavLink to="/attendance" className={linkClass}>
                    <HowToRegOutlinedIcon fontSize="small" />
                    {!collapsed && t('employeeAttendance')}
                </NavLink>

                <NavLink to="/roles" className={linkClass}>
                    <ManageAccountsOutlinedIcon fontSize="small" />
                    {!collapsed && t('roles')}
                </NavLink>

                <NavLink to="/reports" className={linkClass}>
                    <AssessmentOutlinedIcon fontSize="small" />
                    {!collapsed && t('reports')}
                </NavLink>
            </nav>
        </aside>
    );
};

export default Sidebar;
