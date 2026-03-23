import { useState } from 'react';
import { ShoppingCartOutlined } from '@ant-design/icons';
import { useCart } from './Cartcontext';
import CartDrawer from './Cartdrawer';

export default function CartIcon() {
    const { totalItems } = useCart();
    const [open, setOpen] = useState(false);

    return (
        <>
            <button onClick={() => setOpen(true)}
                className="relative w-10 h-10 flex items-center justify-center rounded-xl  transition-colors">
                <ShoppingCartOutlined className="hover:text-black text-3xl text-white cursor-pointer" />
                {totalItems > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-orange-500 text-white text-xs font-black rounded-full flex items-center justify-center">
                        {totalItems > 99 ? '99+' : totalItems}
                    </span>
                )}
            </button>

            <CartDrawer open={open} onClose={() => setOpen(false)} />
        </>
    );
}