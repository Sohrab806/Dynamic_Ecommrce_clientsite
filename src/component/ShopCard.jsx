import { useEffect, useRef, useState } from 'react';
import { LeftOutlined, RightOutlined, ShopOutlined, StarFilled } from '@ant-design/icons';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

/* ── single shop card ── */
const ShopCard = ({ shop }) => {
    const navigate = useNavigate();
    const initials = shop.shopName
        ?.split(' ')
        .slice(0, 2)
        .map(w => w[0])
        .join('')
        .toUpperCase() || '?';

    return (
        <div className="shrink-0 w-64 group cursor-pointer">
            <div className="relative bg-white rounded border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden">

                {/* Banner area */}
                <div className="h-28 bg-linear-to-br from-orange-400 via-orange-500 to-orange-600 relative overflow-hidden">
                    {/* decorative circles */}
                    {/* <div className="absolute -top-1 -right-1 w-20 h-20 bg-orange-400/40 rounded-full" />
                    <div className="absolute -bottom-1 -left-1 w-16 h-16 bg-amber-400/40 rounded-full" /> */}

                    {/* Active badge */}
                    <img src="https://i.ibb.co.com/Kc725jDn/10137826.jpg" alt="10137826" border="0"></img>
                    {shop.status && (
                        <div className="absolute top-3 right-3 flex items-center gap-1 bg-green-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                            <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                            Open
                        </div>
                    )}
                    {!shop.status && (
                        <div className="absolute top-3 right-3 bg-gray-400 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                            Closed
                        </div>
                    )}
                </div>

                {/* Logo */}
                <div className="absolute top-14 left-5">
                    <div className="w-16 h-16 rounded-2xl border-4 border-white shadow-md overflow-hidden bg-orange-500 flex items-center justify-center">
                        {shop.logo
                            ? <img src={shop.logo } alt="" className="w-full h-full object-cover" />
                            : <span className="text-white font-black text-lg">{initials}</span>
                        }
                    </div>
                </div>

                {/* Content */}
                <div className="pt-10 px-5 pb-5">
                    <h3 className="font-black text-gray-800 text-base leading-tight truncate group-hover:text-orange-500 transition-colors">
                        {shop.shopName}
                    </h3>

                    {shop.category && (
                        <span className="inline-block mt-1 text-xs font-bold text-orange-500 bg-orange-50 px-2 py-0.5 rounded-lg">
                            {shop.category?.name || shop.category}
                        </span>
                    )}

                    {shop.description && (
                        <p className="mt-2 text-xs text-gray-400 line-clamp-2 leading-relaxed">
                            {shop.description}
                        </p>
                    )}

                    {/* Stats row */}
                    <div className="mt-3 flex items-center justify-between">
                        {/* Rating */}
                        <div className="flex items-center gap-1">
                            <StarFilled className="text-amber-400 text-xs" />
                            <span className="text-xs font-bold text-gray-700">
                                {shop.rating ? shop.rating.toFixed(1) : 'New'}
                            </span>
                            {shop.totalReviews > 0 && (
                                <span className="text-xs text-gray-400">({shop.totalReviews})</span>
                            )}
                        </div>

                        {/* Product count */}
                        {shop.totalProducts !== undefined && (
                            <div className="flex items-center gap-1 text-xs text-gray-400">
                                <ShopOutlined />
                                <span>{shop.totalProducts} products</span>
                            </div>
                        )}
                    </div>

                    {/* Visit button */}
                    <button onClick={()=>navigate(`/shop/${shop._id}`)} className="mt-4 w-full py-2 rounded-xl text-xs font-black text-orange-500 border-2 border-orange-100 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all">
                        Visit Shop →
                    </button>
                </div>
            </div>
        </div>
    );
};

/* ── skeleton card while loading ── */
const SkeletonCard = () => (
    <div className="shrink-0 w-64 animate-pulse">
        <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden">
            <div className="h-28 bg-gray-100" />
            <div className="pt-10 px-5 pb-5 space-y-3">
                <div className="h-4 bg-gray-100 rounded-lg w-3/4" />
                <div className="h-3 bg-gray-100 rounded-lg w-1/2" />
                <div className="h-3 bg-gray-100 rounded-lg w-full" />
                <div className="h-8 bg-gray-100 rounded-xl w-full mt-2" />
            </div>
        </div>
    </div>
);

/* ══════════════════════════════════════
   MAIN COMPONENT — drop into any page
══════════════════════════════════════ */
export default function ShopCarousel({
    title    = 'Shops Near You',
    subtitle = 'Browse all our verified sellers',
    apiUrl   = 'http://localhost:3000/shop/getall',
    limit    = 20,
}) {
    const [shops,   setShops]   = useState([]);
    const [loading, setLoading] = useState(true);
    const [error,   setError]   = useState(null);
    const trackRef = useRef(null);

    useEffect(() => {
        const fetchShops = async () => {
            try {
                const res = await axios.get(`${apiUrl}?limit=${limit}&status=active`);
                // handle both { data: [...] } and { data: { data: [...] } }
                const raw = res.data?.data ?? res.data;
                setShops(Array.isArray(raw) ? raw : []);
            } catch (err) {
                setError('Could not load shops. Please try again.');
            } finally {
                setLoading(false);
            }
        };
        fetchShops();
    }, [apiUrl, limit]);

    /* manual scroll — no auto rotation */
    const scroll = (dir) => {
        if (!trackRef.current) return;
        trackRef.current.scrollBy({
            left: dir === 'left' ? -300 : 300,
            behavior: 'smooth'
        });
    };

    return (
        <section className="py-12 px-4 md:px-8">

            {/* Header */}
            <div className="flex items-end justify-between mb-8">
                <div>
                    <p className="text-xs font-black text-orange-500 uppercase tracking-widest mb-1">
                        — Marketplace
                    </p>
                    <h2 className="text-3xl font-black text-gray-800">{title}</h2>
                    <p className="text-gray-400 mt-1 text-sm">{subtitle}</p>
                </div>

                {/* Arrow controls */}
                <div className="flex gap-2">
                    <button
                        onClick={() => scroll('left')}
                        className="w-10 h-10 rounded-2xl border-2 border-gray-200 flex items-center justify-center text-gray-500 hover:border-orange-500 hover:text-orange-500 transition-all"
                    >
                        <LeftOutlined />
                    </button>
                    <button
                        onClick={() => scroll('right')}
                        className="w-10 h-10 rounded-2xl border-2 border-gray-200 flex items-center justify-center text-gray-500 hover:border-orange-500 hover:text-orange-500 transition-all"
                    >
                        <RightOutlined />
                    </button>
                </div>
            </div>

            {/* Error state */}
            {error && (
                <div className="text-center py-12 text-gray-400">
                    <ShopOutlined className="text-4xl mb-2" />
                    <p>{error}</p>
                </div>
            )}

            {/* Carousel track */}
            {!error && (
                <div
                    ref={trackRef}
                    className="flex gap-4 overflow-x-auto scroll-smooth pb-4"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    {/* hide webkit scrollbar */}
                    <style>{`.shop-track::-webkit-scrollbar { display: none; }`}</style>

                    {loading
                        ? Array.from({ length: 5 }).map((_, i) => <SkeletonCard key={i} />)
                        : shops.length > 0
                            ? shops.map(shop => <ShopCard key={shop._id} shop={shop} />)
                            : (
                                <div className="w-full text-center py-12 text-gray-400">
                                    <ShopOutlined className="text-4xl mb-2" />
                                    <p>No shops found</p>
                                </div>
                            )
                    }
                </div>
            )}

            {/* View all link */}
            {!loading && shops.length > 0 && (
                <div className="text-center mt-6">
                    <a href="/shops"
                        className="inline-flex items-center gap-2 text-sm font-bold text-orange-500 hover:text-orange-600 transition-colors">
                        View all shops <RightOutlined className="text-xs" />
                    </a>
                </div>
            )}
        </section>
    );
}