import { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import {
    AppstoreOutlined,
    ShopOutlined,
    ShoppingCartOutlined,
    UserOutlined,
    SettingOutlined,
    LogoutOutlined,
    MenuFoldOutlined,
    MenuUnfoldOutlined
} from '@ant-design/icons';

export default function AdminLayout() {
    const [collapsed, setCollapsed] = useState(false);
    const location = useLocation();

    const menuItems = [
        { key: '/admin/dashboard', icon: <AppstoreOutlined />, label: 'Dashboard' },
        { key: '/admin/products', icon: <ShopOutlined />, label: 'Products' },
        { key: '/admin/orders', icon: <ShoppingCartOutlined />, label: 'Orders' },
        { key: '/admin/customers', icon: <UserOutlined />, label: 'Customers' },
        { key: '/admin/settings', icon: <SettingOutlined />, label: 'Settings' },
        { key: '/admin/category', icon: <AppstoreOutlined />, label: 'Category' },
        {key:'/admin/shop-request',icon:<ShopOutlined/>,label:'Shop Request'}
    ];

    return (
        <div className="flex h-screen bg-gray-100 font-sans">
            {/* Sidebar */}
            <aside
                className={`${collapsed ? 'w-20' : 'w-64'} bg-slate-900 text-white transition-all duration-300 flex flex-col shadow-xl z-20`}
            >
                <div className="h-16 flex items-center justify-center border-b border-gray-700">
                    <h1 className={`font-bold text-xl text-orange-500 transition-opacity duration-300 ${collapsed ? 'hidden' : 'block'}`}>
                        AdminPanel
                    </h1>
                    <h1 className={`font-bold text-xl text-orange-500 transition-opacity duration-300 ${!collapsed ? 'hidden' : 'block'}`}>
                        AP
                    </h1>
                </div>

                <nav className="flex-1 overflow-y-auto py-4">
                    <ul className="space-y-1 px-2">
                        {menuItems.map((item) => {
                            const isActive = location.pathname.startsWith(item.key) || (item.key === '/admin/dashboard' && location.pathname === '/admin');
                            return (
                                <li key={item.key}>
                                    <Link
                                        to={item.key}
                                        className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-200 
                                            ${isActive ? 'bg-orange-500 text-white shadow-md' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}
                                    >
                                        <span className="text-xl">{item.icon}</span>
                                        {!collapsed && <span className="font-medium whitespace-nowrap">{item.label}</span>}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                <div className="p-4 border-t border-gray-700">
                    <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:bg-rose-600/20 hover:text-rose-500 transition-colors">
                        <LogoutOutlined className="text-xl" />
                        {!collapsed && <span className="font-medium">Logout</span>}
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col h-screen overflow-hidden">
                {/* Header */}
                <header className="bg-white shadow-sm h-16 flex items-center justify-between px-6 z-10">
                    <button
                        onClick={() => setCollapsed(!collapsed)}
                        className="text-xl text-gray-600 hover:text-orange-500 transition-colors"
                    >
                        {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                    </button>

                    <div className="flex items-center gap-4">
                        <div className="text-right hidden sm:block">
                            <h4 className="font-semibold text-gray-800">Admin User</h4>
                            <p className="text-xs text-gray-500">Super Admin</p>
                        </div>
                        <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 border border-gray-300">
                            <UserOutlined />
                        </div>
                    </div>
                </header>

                {/* Content Outlet */}
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
