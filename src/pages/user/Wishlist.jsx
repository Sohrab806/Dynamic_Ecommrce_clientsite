import { HeartFilled, ShoppingCartOutlined, DeleteOutlined } from '@ant-design/icons';

const wishlistItems = [
    { id: 1, name: 'Fresh Organic Peppers', price: '$12.00', img: 'https://i.ibb.co/1JYCB7GG/bowl-full-peppers-black-table.jpg' },
    { id: 2, name: 'Homemade Potato Chips', price: '$5.50', img: 'https://i.ibb.co/2QjBQ1v/vertical-view-delicious-homemade-chips-pepper-bowl-mayonnaise-ketchup-sauce-with-spoon-newspaper-gra.jpg' },
    { id: 3, name: 'Premium Mineral Water', price: '$2.99', img: 'https://i.ibb.co/3yZwDqCh/plastic-bottle-water-ice-cup.jpg' },
];

export default function Wishlist() {
    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">My Wishlist</h1>
                    <p className="text-gray-500 mt-1">Products you've saved to buy later.</p>
                </div>
                <button className="bg-black text-white px-6 py-3 rounded-2xl font-bold hover:shadow-xl transition-all">
                    Add All to Cart
                </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {wishlistItems.map((item) => (
                    <div key={item.id} className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden group">
                        <div className="h-48 relative overflow-hidden bg-gray-50">
                            <img src={item.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={item.name} />
                            <button className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-xl text-rose-500 hover:bg-rose-500 hover:text-white transition-all shadow-sm">
                                <DeleteOutlined />
                            </button>
                        </div>
                        <div className="p-6 space-y-4">
                            <div>
                                <h3 className="font-bold text-gray-800 text-lg line-clamp-1">{item.name}</h3>
                                <p className="text-rose-500 font-bold text-xl mt-1">{item.price}</p>
                            </div>
                            <div className="flex gap-3">
                                <button className="flex-1 bg-orange-500 text-white py-3 rounded-xl font-bold hover:bg-orange-600 transition-colors shadow-lg shadow-orange-100 flex items-center justify-center gap-2">
                                    <ShoppingCartOutlined /> Add to Cart
                                </button>
                            </div>
                        </div>
                    </div>
                ))}

                {wishlistItems.length === 0 && (
                    <div className="col-span-full text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
                        <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300">
                            <HeartFilled className="text-3xl" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-800">Your wishlist is empty</h3>
                        <p className="text-gray-500 mb-6 font-medium">Save your favorite items here to shop them later.</p>
                        <button className="bg-linear-to-r from-orange-500 to-rose-500 text-white px-8 py-3 rounded-full font-bold">
                            Explore Products
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
