import { ShoppingCartOutlined, HeartOutlined, CarOutlined, WalletOutlined } from '@ant-design/icons';
import { useContext } from 'react';
import { authContext } from '../../component/UserContext';

const StatCard = ({ icon, label, value, color }) => (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
        <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${color}`}>
                {icon}
            </div>
            <div>
                <p className="text-gray-500 text-sm font-medium">{label}</p>
                <h3 className="text-2xl font-bold text-gray-800">{value}</h3>
            </div>
        </div>
    </div>
);

export default function Overview() {
    const {user} = useContext(authContext);
    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Hello, {user.name}! 👋</h1>
                    <p className="text-gray-500 mt-1">Welcome back to your dashboard. Here's what's happening today.</p>
                </div>
                <button className="bg-linear-to-r from-orange-500 to-rose-500 text-white px-6 py-2.5 rounded-full font-bold shadow-lg shadow-orange-200 hover:scale-105 transition-transform">
                    Shop New Arrivals
                </button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    icon={<ShoppingCartOutlined />}
                    label="Total Orders"
                    value="12"
                    color="bg-orange-50 text-orange-500"
                />
                <StatCard
                    icon={<CarOutlined />}
                    label="On the Way"
                    value="2"
                    color="bg-blue-50 text-blue-500"
                />
                <StatCard
                    icon={<HeartOutlined />}
                    label="Wishlist"
                    value="24"
                    color="bg-rose-50 text-rose-500"
                />
                <StatCard
                    icon={<WalletOutlined />}
                    label="Reward Points"
                    value="450"
                    color="bg-emerald-50 text-emerald-500"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Orders */}
                <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-6 border-b border-gray-50 flex items-center justify-between">
                        <h2 className="text-xl font-bold text-gray-800">Recent Orders</h2>
                        <button className="text-orange-500 font-bold text-sm hover:underline">View All</button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50/50">
                                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Order ID</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Date</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider text-right">Total</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {[
                                    { id: '#ORD-7829', date: 'Oct 24, 2023', status: 'Delivered', amount: '$124.00' },
                                    { id: '#ORD-7830', date: 'Oct 26, 2023', status: 'In Transit', amount: '$45.00' },
                                    { id: '#ORD-7831', date: 'Nov 02, 2023', status: 'Processing', amount: '$89.50' },
                                ].map((order, idx) => (
                                    <tr key={idx} className="hover:bg-gray-50/30 transition-colors">
                                        <td className="px-6 py-4 font-bold text-gray-700">{order.id}</td>
                                        <td className="px-6 py-4 text-gray-500 text-sm">{order.date}</td>
                                        <td className="px-6 py-4 font-medium">
                                            <span className={`px-3 py-1 rounded-full text-xs ${order.status === 'Delivered' ? 'bg-emerald-50 text-emerald-600' :
                                                order.status === 'In Transit' ? 'bg-blue-50 text-blue-600' :
                                                    'bg-orange-50 text-orange-600'
                                                }`}>
                                                {order.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right font-bold text-gray-800">{order.amount}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Profile Card */}
                <div className="bg-linear-to-br from-orange-400 to-rose-400 rounded-3xl p-8 text-white flex flex-col items-center text-center">
                    <div className="w-24 h-24 rounded-full border-4 border-white/30 p-1 mb-4 shadow-xl">
                        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=John" className="w-full h-full rounded-full bg-white" alt="profile" />
                    </div>
                    <h2 className="text-2xl font-bold">John Doe</h2>
                    <p className="text-white/80 text-sm mb-6">john.doe@example.com</p>

                    <div className="w-full space-y-3 mb-6">
                        <div className="bg-white/10 rounded-xl p-3 flex justify-between text-sm">
                            <span className="text-white/70 tracking-wide uppercase text-[10px] font-bold">Member Since</span>
                            <span className="font-bold">Jan 2023</span>
                        </div>
                        <div className="bg-white/10 rounded-xl p-3 flex justify-between text-sm">
                            <span className="text-white/70 tracking-wide uppercase text-[10px] font-bold">Points</span>
                            <span className="font-bold">450 pts</span>
                        </div>
                    </div>

                    <button className="w-full bg-white text-orange-500 py-3 rounded-2xl font-bold hover:bg-orange-50 transition-colors shadow-lg">
                        Edit Profile
                    </button>
                </div>
            </div>
        </div>
    );
}
