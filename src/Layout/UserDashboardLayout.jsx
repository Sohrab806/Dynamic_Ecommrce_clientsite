import { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import {
    AppstoreOutlined,
    UserOutlined,
    ShoppingCartOutlined,
    HeartOutlined,
    EnvironmentOutlined,
    SettingOutlined,
    LogoutOutlined,
    MenuFoldOutlined,
    MenuUnfoldOutlined,
    ArrowLeftOutlined,
    
} from '@ant-design/icons';
import { useContext } from 'react';
import { authContext } from '../component/UserContext';



export default function UserDashboardLayout() {
    const [collapsed, setCollapsed] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const {user} = useContext(authContext);

    const basemenuItems = [
        { key: '/dashboard/overview', icon: <AppstoreOutlined />, label: 'Overview' },
        { key: '/dashboard/profile', icon: <UserOutlined />, label: 'My Profile' },
        { key: '/dashboard/orders', icon: <ShoppingCartOutlined />, label: 'My Orders' },
        { key: '/dashboard/wishlist', icon: <HeartOutlined />, label: 'Wishlist' },
        { key: '/dashboard/addresses', icon: <EnvironmentOutlined />, label: 'Addresses' },
        { key: '/dashboard/settings', icon: <SettingOutlined />, label: 'Settings' },
    ];

    const vendorMenuItems = [
        { key: '/dashboard/productEntry', icon: <SettingOutlined />, label: 'Product Entry' },
        { key: '/dashboard/vendor-edit', icon: <SettingOutlined />, label: 'Vendor Edit' },
    ];

const menuItems= user.role === "vendor" ? [...basemenuItems, ...vendorMenuItems] : basemenuItems;

    const handleLogout = () => {
        // Placeholder for logout logic
        localStorage.removeItem('user');
        navigate('/');
    };



    return (
        <div className="flex h-screen bg-gray-50 font-sans">
            {/* Sidebar */}
            <aside
                className={`${collapsed ? 'w-20' : 'w-64'} bg-white border-r border-gray-200 transition-all duration-300 flex flex-col z-20`}
            >
                <div className="h-20 flex items-center px-6 border-b border-gray-100">
                    <Link to="/" className="flex items-center gap-2 overflow-hidden">
                        <div className="w-8 h-8 bg-linear-to-br from-orange-400 to-rose-400 rounded-lg shrink-0 flex items-center justify-center text-white">
                            <UserOutlined />
                        </div>
                        {!collapsed && (
                            <span className="font-bold text-xl bg-linear-to-r from-orange-500 to-rose-500 bg-clip-text text-transparent transition-opacity duration-300">
                                MyAccount
                            </span>
                        )}
                    </Link>
                </div>

                <nav className="flex-1 overflow-y-auto py-6">
                    <ul className="space-y-2 px-3">
                        {menuItems.map((item) => {
                            const isActive = location.pathname === item.key || (item.key === '/dashboard/overview' && location.pathname === '/dashboard');
                            return (
                                <li key={item.key}>
                                    <Link
                                        to={item.key}
                                        className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 
                                            ${isActive
                                                ? 'bg-linear-to-r from-orange-500 to-rose-500 text-white shadow-md'
                                                : 'text-gray-600 hover:bg-gray-100'}`}
                                    >
                                        <span className={`text-lg ${isActive ? 'text-white' : 'text-gray-400'}`}>{item.icon}</span>
                                        {!collapsed && <span className="font-medium whitespace-nowrap">{item.label}</span>}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                <div className="p-4 border-t border-gray-100">
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-rose-50 hover:text-rose-500 transition-colors"
                    >
                        <LogoutOutlined className="text-lg" />
                        {!collapsed && <span className="font-medium">Logout</span>}
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col h-screen overflow-hidden">
                {/* Header */}
                <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 h-20 flex items-center justify-between px-8 z-10">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setCollapsed(!collapsed)}
                            className="p-2 text-gray-400 hover:text-orange-500 hover:bg-orange-50 rounded-lg transition-colors"
                        >
                            {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                        </button>
                        <button
                            onClick={() => navigate('/')}
                            className="hidden sm:flex items-center gap-2 text-gray-500 hover:text-gray-800 transition-colors"
                        >
                            <ArrowLeftOutlined />
                            <span className="text-sm font-medium">Back to Shop</span>
                        </button>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="text-right hidden sm:block">
                            <h4 className="font-bold text-gray-800">{user?.name}</h4>
                            <p className="text-xs text-rose-500 font-medium italic">Premium Member</p>
                        </div>
                        <div className="w-12 h-12 rounded-full p-0.5 bg-linear-to-tr from-orange-400 to-rose-400 shadow-inner">
                            <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-gray-400 border-2 border-white overflow-hidden">
                                {user?.image ? (
                                    <img src={user?.image} alt="avatar" />
                                ) : (
                                    <UserOutlined />
                                )}
                            </div>
                        </div>
                    </div>
                </header>

                {/* Content Outlet */}
                <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 md:p-8">
                    <div className="max-w-6xl mx-auto">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
}
