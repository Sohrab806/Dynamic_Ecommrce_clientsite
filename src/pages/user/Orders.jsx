import { ShoppingCartOutlined, EyeOutlined, CheckCircleOutlined, ClockCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';

const orders = [
    { id: 'ORD-12345', date: 'Feb 05, 2024', status: 'Delivered', total: '$149.99', items: 3, img: 'https://i.ibb.co/1JYCB7GG/bowl-full-peppers-black-table.jpg' },
    { id: 'ORD-12346', date: 'Feb 07, 2024', status: 'Processing', total: '$45.50', items: 1, img: 'https://i.ibb.co/2QjBQ1v/vertical-view-delicious-homemade-chips-pepper-bowl-mayonnaise-ketchup-sauce-with-spoon-newspaper-gra.jpg' },
    { id: 'ORD-12347', date: 'Feb 08, 2024', status: 'In Transit', total: '$89.99', items: 2, img: 'https://i.ibb.co/3yZwDqCh/plastic-bottle-water-ice-cup.jpg' },
    { id: 'ORD-12348', date: 'Feb 01, 2024', status: 'Cancelled', total: '$55.00', items: 1, img: 'https://i.ibb.co/8TRYQQj/flat-lay-composition-cleaning-products-with-copyspace.jpg' },
];

const StatusBadge = ({ status }) => {
    const styles = {
        'Delivered': 'bg-emerald-50 text-emerald-600',
        'Processing': 'bg-orange-50 text-orange-600',
        'In Transit': 'bg-blue-50 text-blue-600',
        'Cancelled': 'bg-rose-50 text-rose-600',
    };

    const icons = {
        'Delivered': <CheckCircleOutlined />,
        'Processing': <ClockCircleOutlined />,
        'In Transit': <ShoppingCartOutlined />,
        'Cancelled': <CloseCircleOutlined />,
    };

    return (
        <span className={`px-3 py-1 flex items-center gap-1.5 rounded-full text-xs font-bold ${styles[status]}`}>
            {icons[status]} {status}
        </span>
    );
};

export default function Orders() {
    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">My Orders</h1>
                    <p className="text-gray-500 mt-1">Check the status of your recent and past orders.</p>
                </div>
                <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
                    {['All', 'Active', 'Delivered', 'Cancelled'].map((tab) => (
                        <button
                            key={tab}
                            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap
                                ${tab === 'All' ? 'bg-black text-white' : 'bg-white text-gray-500 border border-gray-100 hover:bg-gray-50'}`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6">
                {orders.map((order) => (
                    <div key={order.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
                        <div className="flex flex-col md:flex-row gap-6">
                            {/* Product Preview */}
                            <div className="w-full md:w-32 h-32 rounded-2xl overflow-hidden bg-gray-50 shrink-0">
                                <img src={order.img} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="Order product" />
                            </div>

                            {/* Order Details */}
                            <div className="flex-1 space-y-4">
                                <div className="flex flex-wrap items-center justify-between gap-4">
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-800">{order.id}</h3>
                                        <p className="text-gray-500 text-sm">Ordered on {order.date}</p>
                                    </div>
                                    <StatusBadge status={order.status} />
                                </div>

                                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-gray-50">
                                    <div className="flex gap-8">
                                        <div>
                                            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Items</p>
                                            <p className="font-bold text-gray-800">{order.items} items</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Total Amount</p>
                                            <p className="font-bold text-orange-500">{order.total}</p>
                                        </div>
                                    </div>
                                    <button className="flex items-center gap-2 px-6 py-2.5 bg-gray-50 text-gray-700 rounded-xl font-bold border border-gray-200 hover:bg-orange-50 hover:text-orange-500 hover:border-orange-100 transition-all">
                                        <EyeOutlined /> View Details
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}

                {orders.length === 0 && (
                    <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
                        <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300">
                            <ShoppingCartOutlined className="text-3xl" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-800">No orders yet</h3>
                        <p className="text-gray-500 mb-6 font-medium">You haven't placed any orders yet. Start shopping!</p>
                        <button className="bg-linear-to-r from-orange-500 to-rose-500 text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-orange-100 hover:translate-y-[-2px] transition-all">
                            Go to Shop
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
