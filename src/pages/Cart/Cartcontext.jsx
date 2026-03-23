import { createContext, useContext, useState, useEffect } from 'react';

export const CartContext = createContext();

export function useCart() {
    return useContext(CartContext);
}

export default function CartProvider({ children }) {

    // ── load from localStorage on mount ──
    const [cart, setCart] = useState(() => {
        try {
            const saved = localStorage.getItem('cart');
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });

    // ── sync to localStorage on every change ──
    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart));
    }, [cart]);

    /* ─────────────────────────────────────
       ADD TO CART
       product must have: _id, name, price,
       discountPrice, images, unit, shop
    ───────────────────────────────────── */
    const addToCart = (product, quantity = 1) => {
        setCart(prev => {
            const existing = prev.find(item => item._id === product._id);

            if (existing) {
                // already in cart — just increase quantity
                return prev.map(item =>
                    item._id === product._id
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                );
            }

            // new item
            return [...prev, {
                _id:           product._id,
                name:          product.name,
                price:         product.price,
                discountPrice: product.discountPrice || 0,
                image:         product.images?.[0] || '',
                unit:          product.unit,
                shop:          product.shop,
                shopName:      product.shopName || '',
                quantity,
            }];
        });
    };

    /* ─────────────────────────────────────
       REMOVE FROM CART
    ───────────────────────────────────── */
    const removeFromCart = (productId) => {
        setCart(prev => prev.filter(item => item._id !== productId));
    };

    /* ─────────────────────────────────────
       UPDATE QUANTITY
    ───────────────────────────────────── */
    const updateQuantity = (productId, quantity) => {
        if (quantity <= 0) { removeFromCart(productId); return; }
        setCart(prev =>
            prev.map(item =>
                item._id === productId ? { ...item, quantity } : item
            )
        );
    };

    /* ─────────────────────────────────────
       CLEAR CART
    ───────────────────────────────────── */
    const clearCart = () => setCart([]);

    /* ─────────────────────────────────────
       COMPUTED VALUES
    ───────────────────────────────────── */
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    const totalPrice = cart.reduce((sum, item) => {
        const price = item.discountPrice > 0 ? item.discountPrice : item.price;
        return sum + price * item.quantity;
    }, 0);

    const isInCart = (productId) => cart.some(item => item._id === productId);

    const getQuantity = (productId) =>
        cart.find(item => item._id === productId)?.quantity || 0;

    return (
        <CartContext.Provider value={{
            cart,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            totalItems,
            totalPrice,
            isInCart,
            getQuantity,
        }}>
            {children}
        </CartContext.Provider>
    );
}