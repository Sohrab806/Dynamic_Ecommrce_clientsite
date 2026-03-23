import {
    DollarCircleOutlined,
    ShoppingOutlined,
    UsergroupAddOutlined,
    RiseOutlined
} from '@ant-design/icons';

export default function Dashboard() {
    const stats = [
        { title: 'Total Sales', value: '$24,560', icon: <DollarCircleOutlined />, color: 'bg-green-100 text-green-600', trend: '+12%' },
        { title: 'New Orders', value: '1,250', icon: <ShoppingOutlined />, color: 'bg-blue-100 text-blue-600', trend: '+5%' },
        { title: 'New Users', value: '340', icon: <UsergroupAddOutlined />, color: 'bg-purple-100 text-purple-600', trend: '+18%' },
        { title: 'Growth', value: '85%', icon: <RiseOutlined />, color: 'bg-orange-100 text-orange-600', trend: '+4%' },
    ];

    return (
        <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Dashboard Overview</h2>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, index) => (
                    <div key={index} className="bg-white rounded-xl shadow-sm p-6 flex items-start justify-between hover:shadow-md transition-shadow">
                        <div>
                            <p className="text-gray-500 text-sm font-medium mb-1">{stat.title}</p>
                            <h3 className="text-2xl font-bold text-gray-800 mb-1">{stat.value}</h3>
                            <span className="text-green-500 text-xs font-semibold bg-green-50 px-2 py-0.5 rounded-full">{stat.trend} from last month</span>
                        </div>
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-xl ${stat.color}`}>
                            {stat.icon}
                        </div>
                    </div>
                ))}
            </div>

            {/* Placeholder Content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Generic Card */}
                <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6 h-96 border border-gray-100">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-gray-800">Revenue Analytics</h3>
                        <select className="bg-gray-50 border border-gray-200 text-gray-600 text-sm rounded-lg p-2 outline-none">
                            <option>This Week</option>
                            <option>This Month</option>
                            <option>This Year</option>
                        </select>
                    </div>
                    <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
                        Chart Components Placeholder
                    </div>
                </div>

                {/* Side Generic Card */}
                <div className="bg-white rounded-xl shadow-sm p-6 h-96 border border-gray-100 flex flex-col">
                    <h3 className="font-bold text-gray-800 mb-4">Recent Activity</h3>
                    <div className="flex-1 space-y-4 overflow-y-auto pr-2">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition">
                                <div className="w-8 h-8 rounded-full bg-gray-200 shrink-0"></div>
                                <div>
                                    <p className="text-sm text-gray-800 font-medium">New order #202{i}</p>
                                    <p className="text-xs text-gray-500">2 minutes ago</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
