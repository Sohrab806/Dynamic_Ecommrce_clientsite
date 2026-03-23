import { useCart } from './Cartcontext';
import { DeleteOutlined, CloseOutlined, ShopOutlined } from '@ant-design/icons';

export default function CartDrawer({ open, onClose }) {
    const { cart, removeFromCart, updateQuantity, clearCart, totalItems, totalPrice } = useCart();

    return (
        <>
            {/* Backdrop */}
            {open && (
                <div
                    className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
                    onClick={onClose}
                />
            )}

            {/* Drawer */}
            <div className={`fixed top-0 right-0 h-full w-full max-w-sm bg-white z-50 shadow-2xl flex flex-col transition-transform duration-300
                ${open ? 'translate-x-0' : 'translate-x-full'}`}>

                {/* ── Header ── */}
                <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                    <div className="flex items-center gap-2">
                        <h2 className="font-black text-gray-800 text-lg">My Cart</h2>
                        {totalItems > 0 && (
                            <span className="bg-orange-500 text-white text-xs font-black px-2 py-0.5 rounded-full">
                                {totalItems}
                            </span>
                        )}
                    </div>
                    <div className="flex items-center gap-3">
                        {cart.length > 0 && (
                            <button onClick={clearCart}
                                className="text-xs font-bold text-rose-400 hover:text-rose-600 transition-colors">
                                Clear All
                            </button>
                        )}
                        <button onClick={onClose}
                            className="w-8 h-8 rounded-xl bg-gray-100 flex items-center justify-center text-gray-400 hover:bg-gray-200 transition-colors">
                            <CloseOutlined />
                        </button>
                    </div>
                </div>

                {/* ── Items ── */}
                <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
                    {cart.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-gray-300 pb-20">
                            <ShopOutlined className="text-6xl mb-4" />
                            <p className="font-black text-gray-400 text-lg">Your cart is empty</p>
                            <p className="text-sm text-gray-300 mt-1">Add some products to get started</p>
                        </div>
                    ) : (
                        cart.map(item => {
                            const price = item.discountPrice > 0 ? item.discountPrice : item.price;
                            return (
                                <div key={item._id}
                                    className="flex gap-3 bg-gray-50 rounded-2xl p-3 border border-gray-100">

                                    {/* Image */}
                                    <div className="w-14 h-14 rounded-xl overflow-hidden bg-orange-50 flex-shrink-0">
                                        {item.image
                                            ? <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                            : <div className="w-full h-full flex items-center justify-center text-orange-200 text-xl">
                                                <ShopOutlined />
                                              </div>
                                        }
                                    </div>

                                    {/* Info */}
                                    <div className="flex-1 min-w-0">
                                        <p className="font-black text-gray-800 text-sm leading-tight line-clamp-2">
                                            {item.name}
                                        </p>
                                        <div className="flex items-center gap-1.5 mt-0.5">
                                            <span className="text-sm font-black text-orange-500">
                                                ৳{price}
                                            </span>
                                            {item.discountPrice > 0 && (
                                                <span className="text-xs text-gray-400 line-through">৳{item.price}</span>
                                            )}
                                            <span className="text-xs text-gray-400">/{item.unit}</span>
                                        </div>

                                        {/* Quantity controls */}
                                        <div className="flex items-center gap-2 mt-2">
                                            <button
                                                onClick={() => updateQuantity(item._id, item.quantity - 1)}
                                                className="w-6 h-6 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:border-orange-400 hover:text-orange-500 transition-all text-sm font-black">
                                                −
                                            </button>
                                            <span className="text-sm font-black text-gray-800 min-w-[20px] text-center">
                                                {item.quantity}
                                            </span>
                                            <button
                                                onClick={() => updateQuantity(item._id, item.quantity + 1)}
                                                className="w-6 h-6 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:border-orange-400 hover:text-orange-500 transition-all text-sm font-black">
                                                +
                                            </button>
                                            <span className="text-xs text-gray-400 ml-1">
                                                = ৳{(price * item.quantity).toFixed(2)}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Delete */}
                                    <button onClick={() => removeFromCart(item._id)}
                                        className="w-7 h-7 rounded-lg bg-rose-50 text-rose-400 flex items-center justify-center hover:bg-rose-100 transition-colors flex-shrink-0 self-start">
                                        <DeleteOutlined className="text-xs" />
                                    </button>
                                </div>
                            );
                        })
                    )}
                </div>

                {/* ── Footer ── */}
                {cart.length > 0 && (
                    <div className="px-5 py-4 border-t border-gray-100 space-y-3">
                        {/* Summary */}
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-500 font-bold">{totalItems} item{totalItems !== 1 ? 's' : ''}</span>
                            <div className="text-right">
                                <p className="text-xs text-gray-400">Total</p>
                                <p className="text-xl font-black text-gray-800">৳{totalPrice.toFixed(2)}</p>
                            </div>
                        </div>

                        {/* Checkout button */}
                        <button className="w-full py-3.5 bg-orange-500 text-white font-black rounded-2xl hover:bg-orange-600 hover:shadow-lg hover:-translate-y-0.5 transition-all text-sm">
                            Proceed to Checkout →
                        </button>
                    </div>
                )}
            </div>
        </>
    );
}