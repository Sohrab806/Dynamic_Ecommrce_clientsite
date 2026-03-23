import { EnvironmentOutlined, PlusOutlined, MoreOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';

const addresses = [
    { id: 1, type: 'Home', name: 'John Doe', phone: '+1 555-0123', address: '123 Orange Street, Apartment 4B', city: 'Los Angeles, CA 90001', isDefault: true },
    { id: 2, type: 'Work', name: 'John Doe', phone: '+1 555-0123', address: '99 Rose Avenue, Tech Park Building 2', city: 'San Francisco, CA 94103', isDefault: false },
];

export default function Addresses() {
    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Saved Addresses</h1>
                    <p className="text-gray-500 mt-1">Manage your delivery locations for faster checkout.</p>
                </div>
                <button className="bg-linear-to-r from-orange-500 to-rose-500 text-white px-6 py-3 rounded-2xl font-bold shadow-lg shadow-orange-100 flex items-center gap-2 hover:scale-105 transition-transform">
                    <PlusOutlined /> Add New Address
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {addresses.map((addr) => (
                    <div key={addr.id} className={`bg-white p-8 rounded-3xl border-2 transition-all relative group
                        ${addr.isDefault ? 'border-orange-100 shadow-md shadow-orange-50' : 'border-gray-50 hover:border-gray-100 shadow-sm'}`}>

                        {addr.isDefault && (
                            <span className="absolute -top-3 left-8 bg-linear-to-r from-orange-500 to-rose-500 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">
                                Default Address
                            </span>
                        )}

                        <div className="flex justify-between items-start mb-6">
                            <div className="flex items-center gap-3">
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl
                                    ${addr.type === 'Home' ? 'bg-orange-50 text-orange-500' : 'bg-blue-50 text-blue-500'}`}>
                                    <EnvironmentOutlined />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-800">{addr.type}</h3>
                                    <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mt-0.5">{addr.name}</p>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <button className="p-2 text-gray-400 hover:text-orange-500 hover:bg-orange-50 rounded-xl transition-colors">
                                    <EditOutlined />
                                </button>
                                <button className="p-2 text-gray-400 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-colors">
                                    <DeleteOutlined />
                                </button>
                            </div>
                        </div>

                        <div className="space-y-2 text-gray-600 font-medium">
                            <p className="leading-relaxed">{addr.address}</p>
                            <p>{addr.city}</p>
                            <p className="text-sm font-bold text-gray-800 pt-2 flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                                {addr.phone}
                            </p>
                        </div>

                        {!addr.isDefault && (
                            <button className="mt-6 w-full py-2.5 rounded-xl border border-gray-100 text-gray-500 text-sm font-bold hover:bg-gray-50 transition-colors">
                                Set as Default
                            </button>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
