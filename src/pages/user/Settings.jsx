import { useState } from 'react';
import {
    BellOutlined, GlobalOutlined, SafetyOutlined,
    DeleteOutlined, SettingOutlined, PlusOutlined,
    DragOutlined, CloseOutlined, EditOutlined,
    CheckOutlined
} from '@ant-design/icons';
import SiteSettingsTab from './settingPages/SitesettingsTab';
import Toggle from './settingPages/Toggle';





const TABS = [
    { key: 'site', label: 'Site Settings', icon: <SettingOutlined /> },
    { key: 'notifications', label: 'Notifications', icon: <BellOutlined /> },
    { key: 'regional', label: 'Language & Region', icon: <GlobalOutlined /> },
    { key: 'danger', label: 'Advanced', icon: <SafetyOutlined /> },
];

export default function Settings() {
    const [activeTab, setActiveTab] = useState('site');
    const [notifications, setNotifications] = useState({
        orderUpdates: true,
        promotions: false,
        newsletter: true
    });

    return (
        <div className="max-w-4xl mx-auto space-y-6 pb-12">
            <div>
                <h1 className="text-3xl font-bold text-gray-800">Settings</h1>
                <p className="text-gray-500 mt-1">Manage your account preferences and site appearance.</p>
            </div>

            {/* Tab bar */}
            <div className="flex gap-2 bg-gray-100 p-1.5 rounded-2xl w-fit">
                {TABS.map(tab => (
                    <button
                        key={tab.key}
                        onClick={() => setActiveTab(tab.key)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all
                            ${activeTab === tab.key
                                ? 'bg-white text-orange-500 shadow-sm'
                                : 'text-gray-500 hover:text-gray-700'}`}
                    >
                        {tab.icon} {tab.label}
                    </button>
                ))}
            </div>

            {/* Tab content */}
            {activeTab === 'site' && <SiteSettingsTab />}

            {activeTab === 'notifications' && (
                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center text-orange-500">
                            <BellOutlined className="text-xl" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-gray-800">Notifications</h2>
                            <p className="text-sm text-gray-500 font-medium italic">Control how you hear from us</p>
                        </div>
                    </div>
                    <div className="space-y-6">
                        {[
                            { key: 'orderUpdates', title: 'Order Updates', desc: 'Get notified about your order status and delivery.' },
                            { key: 'promotions', title: 'Promotions & Offers', desc: 'Receive updates about flash sales and discounts.' },
                            { key: 'newsletter', title: 'Newsletter', desc: 'Weekly digest of new products and stories.' },
                        ].map(item => (
                            <div key={item.key} className="flex items-center justify-between p-4 rounded-2xl bg-gray-50/50">
                                <div>
                                    <h3 className="font-bold text-gray-800">{item.title}</h3>
                                    <p className="text-sm text-gray-500 font-medium">{item.desc}</p>
                                </div>
                                <Toggle
                                    enabled={notifications[item.key]}
                                    setEnabled={v => setNotifications({ ...notifications, [item.key]: v })}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {activeTab === 'regional' && (
                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-500">
                            <GlobalOutlined className="text-xl" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-gray-800">Language & Region</h2>
                            <p className="text-sm text-gray-500 font-medium italic">Customize your localized experience</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-600 ml-1">Language</label>
                            <select className="w-full px-4 py-3 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-orange-500 transition-all outline-none font-medium text-gray-700">
                                <option>English (US)</option>
                                <option>Spanish</option>
                                <option>French</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-600 ml-1">Currency</label>
                            <select className="w-full px-4 py-3 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-orange-500 transition-all outline-none font-medium text-gray-700">
                                <option>USD ($)</option>
                                <option>EUR (€)</option>
                                <option>GBP (£)</option>
                            </select>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'danger' && (
                <div className="bg-rose-50/50 rounded-3xl border border-rose-100 p-8">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-12 rounded-xl bg-rose-100 flex items-center justify-center text-rose-500">
                            <SafetyOutlined className="text-xl" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-gray-800">Advanced</h2>
                            <p className="text-sm text-rose-500 font-bold uppercase tracking-widest mt-0.5">Danger Zone</p>
                        </div>
                    </div>
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div>
                            <h3 className="font-bold text-gray-800">Deactivate Account</h3>
                            <p className="text-sm text-gray-500 font-medium">Permanently delete your account and all associated data.</p>
                        </div>
                        <button className="flex items-center gap-2 px-6 py-3 bg-white text-rose-500 border border-rose-200 rounded-2xl font-bold hover:bg-rose-500 hover:text-white transition-all shadow-sm">
                            <DeleteOutlined /> Delete Account
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}