import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
    ArrowLeftOutlined, StarFilled, ShopOutlined,
    FilterOutlined, SearchOutlined, AppstoreOutlined,
    BarsOutlined, LoadingOutlined, TagOutlined
} from '@ant-design/icons';
import axios from 'axios';
const API = 'http://localhost:3000/product';
import Layout from '../../Layout/Layout';
import Shopcard from '../../component/shop/Shopcard';
import { useCart } from '../Cart/Cartcontext';
import Offer from '../Banner/Offer';
import Sales from '../Banner/Sales.';




/* ────────────────────────────────────
   PRODUCT CARD
──────────────────────────────────── */
const ProductCard = ({ product }) => {
    const { addToCart, isInCart, getQuantity } = useCart();
    const hasDiscount = product.discountPrice > 0;
    const discount    = hasDiscount
        ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
        : 0;

    return (
        <div className="group bg-white rounded-2xl border border-gray-100 hover:border-orange-200 hover:shadow-lg transition-all duration-300 overflow-hidden cursor-pointer">

            {/* Image */}
            <div className="relative h-44 bg-gradient-to-br from-orange-50 to-amber-50 overflow-hidden">
                {product.images?.[0]
                    ? <img src={product.images[0]} alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    : <div className="w-full h-full flex items-center justify-center text-4xl text-orange-200">
                        <ShopOutlined />
                      </div>
                }

                {/* Discount badge */}
                {hasDiscount && (
                    <span className="absolute top-2 left-2 bg-rose-500 text-white text-xs font-black px-2 py-0.5 rounded-lg">
                        -{discount}%
                    </span>
                )}

                {/* Out of stock */}
                {product.stock === 0 && (
                    <div className="absolute inset-0 bg-white/70 flex items-center justify-center">
                        <span className="text-xs font-black text-gray-400 bg-white px-3 py-1 rounded-full border">
                            Out of Stock
                        </span>
                    </div>
                )}

                {/* Perishable badge */}
                {product.isPerishable && (
                    <span className="absolute top-2 right-2 bg-green-500 text-white text-xs font-bold px-2 py-0.5 rounded-lg">
                        Fresh
                    </span>
                )}
            </div>

            {/* Content */}
            <div className="p-4">
                {/* Category */}
                {product.category?.name && (
                    <p className="text-xs font-bold text-orange-400 mb-1">{product.category.name}</p>
                )}

                <h3 className="font-black text-gray-800 text-sm leading-tight line-clamp-2 group-hover:text-orange-500 transition-colors mb-2">
                    {product.name}
                </h3>

                {/* Rating */}
                {product.totalReviews > 0 && (
                    <div className="flex items-center gap-1 mb-2">
                        <StarFilled className="text-amber-400 text-xs" />
                        <span className="text-xs font-bold text-gray-600">{product.averageRating?.toFixed(1)}</span>
                        <span className="text-xs text-gray-400">({product.totalReviews})</span>
                    </div>
                )}

                {/* Price */}
                <div className="flex items-center justify-between mt-3">
                    <div>
                        <span className="text-base font-black text-gray-800">
                            ৳{hasDiscount ? product.discountPrice : product.price}
                        </span>
                        {hasDiscount && (
                            <span className="text-xs text-gray-400 line-through ml-1">৳{product.price}</span>
                        )}
                        <span className="text-xs text-gray-400 ml-1">/{product.unit}</span>
                    </div>

                    <button
                        onClick={e => { e.stopPropagation(); addToCart(product); }}
                        className="w-8 h-8 bg-orange-500 text-white rounded-xl flex items-center justify-center hover:bg-orange-600 transition-colors text-sm font-black"
                    >
                        {isInCart(product._id) ? getQuantity(product._id) : '+'}
                    </button>
                </div>
            </div>
        </div>
    );
};

/* ────────────────────────────────────
   SKELETON PRODUCT CARD
──────────────────────────────────── */
const SkeletonProduct = () => (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden animate-pulse">
        <div className="h-44 bg-gray-100" />
        <div className="p-4 space-y-3">
            <div className="h-3 bg-gray-100 rounded w-1/3" />
            <div className="h-4 bg-gray-100 rounded w-3/4" />
            <div className="h-4 bg-gray-100 rounded w-1/2" />
            <div className="flex justify-between items-center mt-2">
                <div className="h-5 bg-gray-100 rounded w-1/4" />
                <div className="w-8 h-8 bg-gray-100 rounded-xl" />
            </div>
        </div>
    </div>
);

/* ════════════════════════════════════
   MAIN SHOP PAGE
════════════════════════════════════ */
export default function ShopProductShow() {
    const { shopId } = useParams();
    const navigate   = useNavigate();

    /* ── state ── */
    const [shop,     setShop]     = useState(null);
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);

    const [loadingShop,     setLoadingShop]     = useState(true);
    const [loadingProducts, setLoadingProducts] = useState(true);

    const [filter, setFilter] = useState({
        search:   '',
        category: '',
        sort:     '-createdAt',
        page:     1,
    });

    const [pagination, setPagination] = useState({ current: 1, pages: 1, total: 0 });
    const [gridView,   setGridView]   = useState(true);

    const setF = (key, val) => setFilter(p => ({ ...p, [key]: val, page: 1 }));

// fetch categories
useEffect(() => {
    axios.get(`${API}/categories/all`)
        .then(r => setCategories(r.data?.data || r.data.data))
        .catch(() => setCategories([]));
}, []);

    /* ── fetch shop details ── */
    useEffect(() => {
        axios.get(`${API}/shop/${shopId}`,{
            
        })
            .then(r => setShop(r.data?.data || r.data))
            .catch(() => navigate('/'))
            .finally(() => setLoadingShop(false));
    }, [shopId]);

    /* ── fetch products ── */
    useEffect(() => {
        setLoadingProducts(true);
        const params = new URLSearchParams({
            shop:     shopId,
            page:     filter.page,
            limit:    12,
            sort:     filter.sort,
            ...(filter.search   && { search:   filter.search }),
            ...(filter.category && { category: filter.category }),
        });
    console.log('params',params.toString());
        axios.get(`${API}/shop/products?${params}`,{headers:{
            Authorization: `Bearer ${localStorage.getItem("token")}`,
        }})
            .then(r => {
                setProducts(r.data?.data || []);
                console.log('products',r.data?.data);
                setPagination(r.data?.pagination || { current: 1, pages: 1 });

                // extract unique categories from products for filter
                const cats = r.data?.data
                    ?.map(p => p.category)
                    .filter((c, i, arr) => c && arr.findIndex(x => x?._id === c?._id) === i) || [];
                if (filter.page === 1) setCategories(cats);
            })
            .finally(() => setLoadingProducts(false));
    }, [shopId, filter]);

    /* ── shop header skeleton ── */
    if (loadingShop) return (
        <div className="min-h-screen bg-gray-50 animate-pulse">
            <div className="h-52 bg-gray-200" />
            <div className="max-w-6xl mx-auto px-4 -mt-10">
                <div className="w-24 h-24 rounded-3xl bg-gray-200 border-4 border-white" />
                <div className="mt-4 space-y-2">
                    <div className="h-6 bg-gray-200 rounded w-48" />
                    <div className="h-4 bg-gray-200 rounded w-80" />
                </div>
            </div>
        </div>
    );

    const initials = shop?.shopName?.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase() || '?';

    return (
        <Layout>

       
        <div className="min-h-screen  bg-gray-50">

            {/* ══ SHOP HEADER BANNER ══ */}
            <div className="relative h-52 bg-gradient-to-br from-orange-400 via-orange-300 to-amber-300 overflow-hidden rounded-2xl">
                {/* decorative blobs */}
                <div className="absolute -top-10 -right-10 w-48 h-48 bg-white/10 rounded-full blur-2xl" />
                <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-amber-300/30 rounded-full blur-2xl" />

                {/* Back button */}
                <button onClick={() => navigate(-1)}
                    className="absolute top-5 left-5 flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-bold hover:bg-white/30 transition-all">
                    <ArrowLeftOutlined /> Back
                </button>

                {/* Active badge */}
                {shop?.isActive && (
                    <div className="absolute top-5 right-5 flex items-center gap-1.5 bg-green-500 text-white text-xs font-bold px-3 py-1.5 rounded-full">
                        <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" /> Open Now
                    </div>
                )}
            </div>

            <div className="max-w-7xl mx-auto px-4">

                {/* ══ SHOP INFO ══ */}
                <div className="relative mb-8 -mt-7">
                    <div className="flex flex-col sm:flex-row sm:items-end gap-4">

                        {/* Logo */}
                        <div className="w-24 h-24 rounded-3xl border-4 border-white shadow-xl overflow-hidden bg-orange-500 flex items-center justify-center flex-shrink-0">
                            {shop?.logo
                                ? <img src={shop.logo} alt={'LOGO'} className="w-full h-full object-cover" />
                                : <span className="text-white font-black text-2xl">{initials}</span>
                            }
                        </div>

                        {/* Shop details */}
                        <div className="pb-1 flex-1">
                            <h1 className="text-2xl font-black text-gray-800">{shop?.shopName.toUpperCase()}</h1>

                            {shop?.category && (
                                <span className="inline-block text-xs font-bold text-orange-500 bg-orange-50 border border-orange-100 px-2.5 py-0.5 rounded-lg mt-1">
                                    {shop.category?.name || shop.category}
                                </span>
                            )}

                            {shop?.description && (
                                <p className="text-sm text-gray-500 p-2 mt-2 max-w-xl leading-relaxed">
                                    {shop.description}
                                </p>
                            )}

                            {/* Stats row */}
                            <div className="flex flex-wrap items-center gap-4 mt-3">
                                {shop?.rating > 0 && (
                                    <div className="flex items-center gap-1.5">
                                        <StarFilled className="text-amber-400 text-sm" />
                                        <span className="text-sm font-black text-gray-700">{shop.rating?.toFixed(1)}</span>
                                        {shop.totalReviews > 0 && (
                                            <span className="text-xs text-gray-400">({shop.totalReviews} reviews)</span>
                                        )}
                                    </div>
                                )}
                                <div className="flex items-center gap-1.5 text-sm text-gray-500">
                                    <ShopOutlined />
                                    <span>{pagination.total || 0} products</span>
                                </div>
                                {shop?.createdAt && (
                                    <span className="text-xs text-gray-400">
                                        Since {new Date(shop.createdAt).getFullYear()}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* ══ FILTERS ══ */}
                <div className="bg-white rounded-2xl border border-gray-100 p-4 mb-6 flex flex-wrap gap-3 items-center">

                    {/* Search */}
                    <div className="relative flex-1 min-w-48">
                        <SearchOutlined className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                        <input type="text" value={filter.search}
                            onChange={e => setF('search', e.target.value)}
                            placeholder="Search products..."
                            className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-orange-400 transition-all" />
                    </div>

                    {/* Category filter */}
                    {categories.length > 0 && (
                        <select value={filter.category} onChange={e => setF('category', e.target.value)}
                            className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-orange-400 transition-all">
                            <option value="">All Categories</option>
                            {categories.map(c => (
                                <option key={c._id} value={c._id}>{c.name}</option>
                            ))}
                        </select>
                    )}

                    {/* Sort */}
                    <select value={filter.sort} onChange={e => setF('sort', e.target.value)}
                        className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-orange-400 transition-all">
                        <option value="-createdAt">Newest First</option>
                        <option value="createdAt">Oldest First</option>
                        <option value="price">Price: Low to High</option>
                        <option value="-price">Price: High to Low</option>
                        <option value="-averageRating">Top Rated</option>
                    </select>

                    {/* Grid/List toggle */}
                    <div className="flex gap-1 bg-gray-100 p-1 rounded-xl ml-auto">
                        <button onClick={() => setGridView(true)}
                            className={`p-1.5 rounded-lg transition-all ${gridView ? 'bg-white shadow text-orange-500' : 'text-gray-400'}`}>
                            <AppstoreOutlined />
                        </button>
                        <button onClick={() => setGridView(false)}
                            className={`p-1.5 rounded-lg transition-all ${!gridView ? 'bg-white shadow text-orange-500' : 'text-gray-400'}`}>
                            <BarsOutlined />
                        </button>
                    </div>
                </div>

              <section>
              <h1 className='text-2xl font-bold text-center mb-4'>Featured Categories :</h1>
               <Shopcard categories={categories} />
              </section>

              <section>
                  <h1 className='text-3xl font-bold mb-4'>Featured Products :</h1>
              </section>

                  {/* ══ PRODUCTS GRID ══ */}
                {loadingProducts ? (
                    <div className={`grid gap-4 mb-10 ${gridView
                        ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4'
                        : 'grid-cols-1 sm:grid-cols-2'}`}>
                        {Array.from({ length: 8 }).map((_, i) => <SkeletonProduct key={i} />)}
                    </div>
                ) : products.length === 0 ? (
                    <div className="text-center py-20 text-gray-300">
                        <ShopOutlined className="text-5xl mb-3" />
                        <p className="font-bold text-gray-400">No products found</p>
                        {filter.search && (
                            <button onClick={() => setF('search', '')}
                                className="mt-3 text-sm text-orange-500 hover:underline">
                                Clear search
                            </button>
                        )}
                    </div>
                ) : (
                    <div className={`grid gap-4 mb-10 ${gridView
                        ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4'
                        : 'grid-cols-1 sm:grid-cols-2'}`}>
                        {products.map(p => <ProductCard key={p._id} product={p} />)}
                    </div>
                )}

                {/* ══ PAGINATION ══ */}
                {pagination.pages > 1 && (
                    <div className="flex justify-center items-center gap-2 pb-16">
                        <button
                            disabled={filter.page === 1}
                            onClick={() => setFilter(p => ({ ...p, page: p.page - 1 }))}
                            className="px-4 py-2 text-sm font-bold border border-gray-200 rounded-xl hover:border-orange-400 hover:text-orange-500 disabled:opacity-40 disabled:cursor-not-allowed transition-all">
                            ← Prev
                        </button>

                        {Array.from({ length: pagination.pages }, (_, i) => i + 1)
                            .filter(n => n === 1 || n === pagination.pages || Math.abs(n - filter.page) <= 1)
                            .map((n, i, arr) => (
                                <>
                                    {i > 0 && arr[i - 1] !== n - 1 && (
                                        <span key={`dots-${n}`} className="text-gray-300 px-1">…</span>
                                    )}
                                    <button key={n}
                                        onClick={() => setFilter(p => ({ ...p, page: n }))}
                                        className={`w-9 h-9 rounded-xl text-sm font-bold transition-all
                                            ${filter.page === n
                                                ? 'bg-orange-500 text-white shadow-md'
                                                : 'border border-gray-200 hover:border-orange-400 hover:text-orange-500'}`}>
                                        {n}
                                    </button>
                                </>
                            ))
                        }

                        <button
                            disabled={filter.page === pagination.pages}
                            onClick={() => setFilter(p => ({ ...p, page: p.page + 1 }))}
                            className="px-4 py-2 text-sm font-bold border border-gray-200 rounded-xl hover:border-orange-400 hover:text-orange-500 disabled:opacity-40 disabled:cursor-not-allowed transition-all">
                            Next →
                        </button>
                    </div>
                )}
            </div>
{/* <section>
    <h1 className="text-2xl font-bold text-gray-800 mb-4">Special Offer</h1>
    <Offer/>
</section>


<section>
    <h1 className="text-2xl font-bold text-gray-800 mb-4">Sales</h1>
    <Sales/>
</section> */}

        </div>
        </Layout>
    );
}