import NotificationsNoneOutlinedIcon from '@mui/icons-material/NotificationsNoneOutlined';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import MenuOutlinedIcon from '@mui/icons-material/MenuOutlined';
import LanguageOutlinedIcon from '@mui/icons-material/LanguageOutlined';
import { useState } from 'react';
import { useDispatch } from "react-redux";
import { logout } from "../redux/authSlice";
import { useTranslation } from "react-i18next";

const Header = ({ onToggleSidebar }) => {
    const [showMenu, setShowMenu] = useState(false);
    const dispatch = useDispatch();

    const handleLogout = () => {
        // Clear token (or any auth data)
        // localStorage.removeItem("token");
        // sessionStorage.removeItem("token"); // just in case
        // navigate("/"); // redirect to login page
        dispatch(logout());
    };
    const { i18n } = useTranslation();
    const [showLangMenu, setShowLangMenu] = useState(false);

    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);
        localStorage.setItem("app_language", lng);
        setShowLangMenu(false); // close after click
    };
    return (
        <header className="bg-white shadow-md px-4 p-4 flex justify-between items-center header">
            <div className="flex items-center gap-4">
                {/* <button onClick={onToggleSidebar} className="text-xl">☰</button> */}
                <MenuOutlinedIcon onClick={onToggleSidebar} fontSize="medium" className="cursor-pointer" />
                <div className="ipt-class">
                    <input type="text" placeholder="Search" />
                    <SearchOutlinedIcon fontSize="small" className="icn" />
                </div>
            </div>
            <div className="flex gap-2 items-center">
                <div>
                    <h1 className="text-lg font-bold">Welcome Admin</h1>
                    <p></p>
                </div>
                <LanguageOutlinedIcon className="cursor-pointer" fontSize="small" onClick={() => setShowLangMenu(!showLangMenu)} />
                {showLangMenu && (
                    <div className="absolute top-14 right-20 bg-white shadow-lg rounded-md w-28 p-2 z-50">
                        <button
                            onClick={() => changeLanguage("en")}
                            className="w-full text-left px-3 py-2 hover:bg-gray-100 rounded"
                        >
                            English
                        </button>
                        <button
                            onClick={() => changeLanguage("ta")}
                            className="w-full text-left px-3 py-2 hover:bg-gray-100 rounded"
                        >
                            தமிழ்
                        </button>
                        <button
                            onClick={() => changeLanguage("ja")}
                            className="w-full text-left px-3 py-2 hover:bg-gray-100 rounded"
                        >
                            日本語
                        </button>
                    </div>
                )}

                <NotificationsNoneOutlinedIcon fontSize="small" />
                <span>Admin</span>
                <img
                    src="/sample.jpg"
                    className="rounded-full profile-pic cursor-pointer"
                    alt="Profile"
                    onClick={() => setShowMenu(!showMenu)}
                />
                {/* Popover menu */}
                {showMenu && (
                    <div className="absolute top-14 right-0 bg-white shadow-lg rounded-md w-32 p-2 z-50">
                        <button
                            onClick={handleLogout}
                            className="w-full text-left px-3 py-2 hover:bg-gray-100 rounded"
                        >
                            Logout
                        </button>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;