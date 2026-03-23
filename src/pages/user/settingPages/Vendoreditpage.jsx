import { useState, useEffect, useRef } from 'react';
import {
    ShopOutlined, EditOutlined, SaveOutlined, LoadingOutlined,
    CheckOutlined, CloseOutlined, CameraOutlined, InboxOutlined,
    TagOutlined, DeleteOutlined, PlusOutlined, StarFilled,
    WarningOutlined
} from '@ant-design/icons';
import axios from 'axios';

const API = 'http://localhost:3000/product';

const inputCls  = "w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/10 transition-all";
const selectCls = `${inputCls} cursor-pointer`;

const UNITS         = ['kg', 'gram', 'liter', 'ml', 'pcs', 'packet', 'box', 'dozen'];
const BUSINESS_TYPES = ['Manufacturer', 'Retailer', 'Wholesaler', 'Distributor'];

/* ────────────────────────────────────
   HELPERS
──────────────────────────────────── */
const Field = ({ label, required, hint, children }) => (
    <div className="space-y-1.5">
        <label className="text-xs font-black text-gray-500 uppercase tracking-wide">
            {label} {required && <span className="text-rose-400">*</span>}
        </label>
        {children}
        {hint && <p className="text-xs text-gray-400">{hint}</p>}
    </div>
);

const Toast = ({ toast }) => {
    if (!toast.msg) return null;
    return (
        <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-2 px-5 py-3 rounded-2xl text-white text-sm font-bold shadow-2xl transition-all
            ${toast.type === 'error' ? 'bg-rose-500' : 'bg-green-500'}`}>
            {toast.type === 'error' ? <CloseOutlined /> : <CheckOutlined />}
            {toast.msg}
        </div>
    );
};

const Toggle = ({ value, onChange, label }) => (
    <div className="flex items-center gap-3">
        <button type="button" onClick={() => onChange(!value)}
            className={`w-11 h-6 rounded-full transition-colors relative flex-shrink-0 ${value ? 'bg-orange-500' : 'bg-gray-200'}`}>
            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${value ? 'left-6' : 'left-1'}`} />
        </button>
        {label && <span className="text-sm text-gray-500">{label}</span>}
    </div>
);

/* ════════════════════════════════════
   SHOP EDIT FORM
════════════════════════════════════ */
const ShopEditForm = ({ token, showToast }) => {
    const [form,     setForm]     = useState(null);
    const [loading,  setLoading]  = useState(true);
    const [load,     setLoad]     = useState(false);
    const [saving,   setSaving]   = useState(false);
    const [uploading,setUploading]= useState(false);
    const logoRef = useRef(null);

    const headers = { Authorization: `Bearer ${token}` };
    const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

    /* fetch my shop */
    useEffect(() => {
        axios.get(`${API}/shop/my`, {
            headers:{
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        })
            .then(r => setForm(r.data?.data || r.data))
            .catch(() => showToast('Could not load shop details', 'error'))
            .finally(() => setLoading(false));
    }, [load]);

    /* logo upload */
    const handleLogoUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setUploading(true);
        try {
            const fd = new FormData();
            fd.append('image', file);
            const res  = await fetch(
                `https://api.imgbb.com/1/upload?key=f9356869104abe017b408d47869a8755`,
                { method: 'POST', body: fd }
            );
            const data = await res.json();
            if (data.success) set('logo', data.data.url);
            else showToast('Image upload failed', 'error');
        } finally {
            setUploading(false);
            logoRef.current.value = '';
        }
    };

    const handleSave = async () => {
        if (!form.shopName?.trim() || !form.email?.trim()) {
            showToast('Shop name and email are required', 'error');
            return;
        }
        setSaving(true);
        try {
            const payload = {
                shopName:                   form.shopName,
                ownerName:                  form.ownerName,
                email:                      form.email,
                phone:                      form.phone,
                businessType:               form.businessType,
                businessAddress:            form.businessAddress,
                description:                form.description,
                logo:                       form.logo,
                businessRegistrationNumber: form.businessRegistrationNumber,
            };
            await axios.put(`http://localhost:3000/shop/update/${form._id}`, payload, {
                headers:{
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });
            showToast('Shop updated successfully!');
            setLoad(true);
        } catch (err) {
            showToast(err.response?.data?.message || 'Failed to update shop', 'error');
        } finally {
            setSaving(false);
        }
    };

    if (loading) return (
        <div className="space-y-4 animate-pulse">
            {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-12 bg-gray-100 rounded-xl" />
            ))}
        </div>
    );

    if (!form) return (
        <div className="text-center py-16 text-gray-400">
            <ShopOutlined className="text-5xl mb-3" />
            <p>No shop found. Create one first.</p>
        </div>
    );

    const initials = form.shopName?.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase() || '?';

    return (
        <div className="space-y-8">

            {/* Logo */}
            <div className="flex items-center gap-6">
                <div className="relative">
                    <div className="w-24 h-24 rounded-3xl overflow-hidden border-4 border-gray-100 shadow-md bg-orange-100 flex items-center justify-center">
                        {form.logo && form.logo !== 'no-photo.jpg'
                            ? <img src={form.logo} alt="logo" className="w-full h-full object-cover" />
                            : <span className="text-2xl font-black text-orange-400">{initials}</span>
                        }
                    </div>
                    <button type="button" onClick={() => logoRef.current?.click()}
                        className="absolute -bottom-1 -right-1 w-8 h-8 bg-orange-500 text-white rounded-xl flex items-center justify-center shadow-lg hover:bg-orange-600 transition-colors">
                        {uploading ? <LoadingOutlined /> : <CameraOutlined />}
                    </button>
                    <input ref={logoRef} type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} />
                </div>
                <div>
                    <p className="font-black text-gray-800 text-lg">{form.shopName}</p>
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-lg
                        ${form.status === 'active'    ? 'bg-green-100 text-green-600'  :
                          form.status === 'pending'   ? 'bg-amber-100 text-amber-600'  :
                                                        'bg-rose-100  text-rose-600'}`}>
                        {form.status?.charAt(0).toUpperCase() + form.status?.slice(1)}
                    </span>
                </div>
            </div>

            {/* Fields grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <Field label="Shop Name" required>
                    <input type="text" value={form.shopName || ''} onChange={e => set('shopName', e.target.value)}
                        className={inputCls} placeholder="Your shop name" />
                </Field>

                <Field label="Owner Name" required>
                    <input type="text" value={form.ownerName || ''} onChange={e => set('ownerName', e.target.value)}
                        className={inputCls} placeholder="Your full name" />
                </Field>

                <Field label="Email" required>
                    <input type="email" value={form.email || ''} onChange={e => set('email', e.target.value)}
                        className={inputCls} />
                </Field>

                <Field label="Phone">
                    <input type="text" value={form.phone || ''} onChange={e => set('phone', e.target.value)}
                        className={inputCls} placeholder="01XXXXXXXXX" />
                </Field>

                <Field label="Business Type">
                    <select value={form.businessType || ''} onChange={e => set('businessType', e.target.value)}
                        className={selectCls}>
                        {BUSINESS_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                </Field>

                <Field label="Registration Number">
                    <input type="text" value={form.businessRegistrationNumber || ''}
                        onChange={e => set('businessRegistrationNumber', e.target.value)}
                        className={inputCls} />
                </Field>

                <Field label="Business Address" hint="Street, city, area">
                    <input type="text" value={form.businessAddress || ''} onChange={e => set('businessAddress', e.target.value)}
                        className={inputCls} />
                </Field>

                <Field label="Description" hint="Max 500 characters">
                    <textarea rows={3} value={form.description || ''} onChange={e => set('description', e.target.value)}
                        maxLength={500}
                        className={`${inputCls} resize-none md:col-span-2`} />
                </Field>
            </div>

            <div className="flex justify-end pt-2">
                <button onClick={handleSave} disabled={saving}
                    className="flex items-center gap-2 px-8 py-3 bg-orange-500 text-white rounded-2xl font-black text-sm hover:bg-orange-600 hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-50">
                    {saving ? <LoadingOutlined /> : <SaveOutlined />}
                    Save Shop Details
                </button>
            </div>
        </div>
    );
};

/* ════════════════════════════════════
   PRODUCT EDIT ROW (inline)
════════════════════════════════════ */
const ProductRow = ({ product, categories, onUpdate, onDelete, token, showToast }) => {
    const [editing, setEditing] = useState(false);
    const [form,    setForm]    = useState({
        name:          product.name,
        price:         product.price,
        discountPrice: product.discountPrice || 0,
        stock:         product.stock,
        unit:          product.unit,
        isActive:      product.isActive,
        isPerishable:  product.isPerishable,
        description:   product.description,
        category:      product.category?._id || product.category,
        saving:        false,
    });

    const headers = { Authorization: `Bearer ${token}` };
    const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

    const save = async () => {
        set('saving', true);
        try {
            const res = await axios.put(`${API}/${product._id}`,
                {
                    name:          form.name,
                    price:         Number(form.price),
                    discountPrice: Number(form.discountPrice),
                    stock:         Number(form.stock),
                    unit:          form.unit,
                    isActive:      form.isActive,
                    isPerishable:  form.isPerishable,
                    description:   form.description,
                    category:      form.category,
                },
                { headers }
            );
            onUpdate(res.data.data);
            setEditing(false);
            showToast(`"${form.name}" updated!`);
        } catch (err) {
            showToast(err.response?.data?.message || 'Failed to update', 'error');
        } finally {
            set('saving', false);
        }
    };

    const cancel = () => {
        setForm({
            name:          product.name,
            price:         product.price,
            discountPrice: product.discountPrice || 0,
            stock:         product.stock,
            unit:          product.unit,
            isActive:      product.isActive,
            isPerishable:  product.isPerishable,
            description:   product.description,
            category:      product.category?._id || product.category,
            saving:        false,
        });
        setEditing(false);
    };

    return (
        <div className={`border rounded-2xl transition-all ${editing ? 'border-orange-300 bg-orange-50/20' : 'border-gray-100 bg-white'}`}>

            {/* Collapsed view */}
            {!editing && (
                <div className="flex items-center gap-3 p-4">
                    {/* Thumbnail */}
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-orange-50 flex-shrink-0">
                        {product.images?.[0]
                            ? <img src={product.images[0]} className="w-full h-full object-cover" alt={product.name} />
                            : <div className="w-full h-full flex items-center justify-center text-orange-200 text-xl">
                                <ShopOutlined />
                              </div>
                        }
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                        <p className="font-black text-gray-800 text-sm truncate">{product.name}</p>
                        <div className="flex items-center gap-3 mt-0.5">
                            <span className="text-xs font-bold text-orange-500">৳{product.discountPrice > 0 ? product.discountPrice : product.price}</span>
                            {product.discountPrice > 0 && (
                                <span className="text-xs text-gray-400 line-through">৳{product.price}</span>
                            )}
                            <span className="text-xs text-gray-400">Stock: {product.stock} {product.unit}</span>
                            {product.averageRating > 0 && (
                                <span className="flex items-center gap-0.5 text-xs text-gray-500">
                                    <StarFilled className="text-amber-400 text-xs" />{product.averageRating?.toFixed(1)}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Status */}
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-lg flex-shrink-0
                        ${product.isActive ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                        {product.isActive ? 'Active' : 'Hidden'}
                    </span>

                    {/* Actions */}
                    <div className="flex gap-1.5 flex-shrink-0">
                        <button onClick={() => setEditing(true)}
                            className="w-8 h-8 bg-orange-50 text-orange-400 rounded-lg flex items-center justify-center hover:bg-orange-100 transition-colors">
                            <EditOutlined className="text-xs" />
                        </button>
                        <button onClick={() => onDelete(product._id)}
                            className="w-8 h-8 bg-rose-50 text-rose-400 rounded-lg flex items-center justify-center hover:bg-rose-100 transition-colors">
                            <DeleteOutlined className="text-xs" />
                        </button>
                    </div>
                </div>
            )}

            {/* Expanded edit form */}
            {editing && (
                <div className="p-5 space-y-4">
                    <div className="flex items-center justify-between mb-2">
                        <p className="font-black text-gray-700 text-sm">Editing: {product.name}</p>
                        <button onClick={cancel} className="text-gray-400 hover:text-gray-600 transition-colors">
                            <CloseOutlined />
                        </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="sm:col-span-2">
                            <label className="text-xs font-black text-gray-500 uppercase tracking-wide mb-1.5 block">Product Name</label>
                            <input type="text" value={form.name} onChange={e => set('name', e.target.value)}
                                className={inputCls} />
                        </div>

                        <div>
                            <label className="text-xs font-black text-gray-500 uppercase tracking-wide mb-1.5 block">Price (৳)</label>
                            <input type="number" min="0" value={form.price} onChange={e => set('price', e.target.value)}
                                className={inputCls} />
                        </div>

                        <div>
                            <label className="text-xs font-black text-gray-500 uppercase tracking-wide mb-1.5 block">Discount Price (৳)</label>
                            <input type="number" min="0" value={form.discountPrice} onChange={e => set('discountPrice', e.target.value)}
                                className={inputCls} />
                        </div>

                        <div>
                            <label className="text-xs font-black text-gray-500 uppercase tracking-wide mb-1.5 block">Stock</label>
                            <input type="number" min="0" value={form.stock} onChange={e => set('stock', e.target.value)}
                                className={inputCls} />
                        </div>

                        <div>
                            <label className="text-xs font-black text-gray-500 uppercase tracking-wide mb-1.5 block">Unit</label>
                            <select value={form.unit} onChange={e => set('unit', e.target.value)} className={selectCls}>
                                {UNITS.map(u => <option key={u} value={u}>{u}</option>)}
                            </select>
                        </div>

                        <div>
                            <label className="text-xs font-black text-gray-500 uppercase tracking-wide mb-1.5 block">Category</label>
                            <select value={form.category} onChange={e => set('category', e.target.value)} className={selectCls}>
                                <option value="">Select category</option>
                                {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
                            </select>
                        </div>

                        <div className="sm:col-span-2">
                            <label className="text-xs font-black text-gray-500 uppercase tracking-wide mb-1.5 block">Description</label>
                            <textarea rows={2} value={form.description} onChange={e => set('description', e.target.value)}
                                className={`${inputCls} resize-none`} />
                        </div>

                        {/* Toggles */}
                        <div className="flex gap-6">
                            <div className="flex items-center gap-2">
                                <Toggle value={form.isActive} onChange={v => set('isActive', v)} />
                                <span className="text-xs font-bold text-gray-500">{form.isActive ? 'Active' : 'Hidden'}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Toggle value={form.isPerishable} onChange={v => set('isPerishable', v)} />
                                <span className="text-xs font-bold text-gray-500">Perishable</span>
                            </div>
                        </div>
                    </div>

                    {/* Save/Cancel */}
                    <div className="flex justify-end gap-3 pt-2">
                        <button onClick={cancel}
                            className="px-5 py-2 text-sm font-bold text-gray-400 hover:text-gray-600 transition-colors">
                            Cancel
                        </button>
                        <button onClick={save} disabled={form.saving}
                            className="flex items-center gap-2 px-6 py-2 bg-orange-500 text-white rounded-xl font-bold text-sm hover:bg-orange-600 transition-all disabled:opacity-50">
                            {form.saving ? <LoadingOutlined /> : <CheckOutlined />}
                            Save
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

/* ════════════════════════════════════
   PRODUCTS EDIT PANEL
════════════════════════════════════ */
const ProductsEditPanel = ({ token, showToast }) => {
    const [products,   setProducts]   = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading,    setLoading]    = useState(true);
    const [search,     setSearch]     = useState('');
    const [page,       setPage]       = useState(1);
    const [pagination, setPagination] = useState({ pages: 1 });

    const headers = { Authorization: `Bearer ${token}` };

    useEffect(() => {
        axios.get(`${API}/categories/all`)
            .then(r => setCategories(r.data?.data || []));
    }, []);

    useEffect(() => {
        setLoading(true);
        const params = new URLSearchParams({ page, limit: 10, ...(search && { search }) });
        axios.get(`${API}/shop/products?${params}`, { headers })
            .then(r => {
                setProducts(r.data?.data || []);
                setPagination(r.data?.pagination || { pages: 1 });
            })
            .catch(() => showToast('Could not load products', 'error'))
            .finally(() => setLoading(false));
    }, [page, search]);

    const updateProduct = (updated) =>
        setProducts(p => p.map(x => x._id === updated._id ? updated : x));

    const deleteProduct = async (id) => {
        if (!confirm('Delete this product?')) return;
        try {
            await axios.delete(`${API}/${id}`, { headers });
            setProducts(p => p.filter(x => x._id !== id));
            showToast('Product deleted');
        } catch (err) {
            showToast(err.response?.data?.message || 'Failed to delete', 'error');
        }
    };

    return (
        <div className="space-y-4">
            {/* Search */}
            <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span>
                <input type="text" value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
                    placeholder="Search your products..."
                    className="w-full pl-9 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-orange-400 transition-all" />
            </div>

            {/* List */}
            {loading
                ? Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="h-20 bg-gray-100 rounded-2xl animate-pulse" />
                ))
                : products.length === 0
                    ? <div className="text-center py-16 text-gray-300">
                        <ShopOutlined className="text-5xl mb-3" />
                        <p className="text-gray-400 font-bold">No products found</p>
                      </div>
                    : products.map(p => (
                        <ProductRow key={p._id} product={p}
                            categories={categories}
                            onUpdate={updateProduct}
                            onDelete={deleteProduct}
                            token={token}
                            showToast={showToast} />
                    ))
            }

            {/* Pagination */}
            {pagination.pages > 1 && (
                <div className="flex justify-center gap-2 pt-2">
                    <button disabled={page === 1} onClick={() => setPage(p => p - 1)}
                        className="px-4 py-2 text-sm font-bold border border-gray-200 rounded-xl hover:border-orange-400 hover:text-orange-500 disabled:opacity-40 transition-all">
                        ← Prev
                    </button>
                    <span className="px-4 py-2 text-sm text-gray-500">
                        Page {page} of {pagination.pages}
                    </span>
                    <button disabled={page === pagination.pages} onClick={() => setPage(p => p + 1)}
                        className="px-4 py-2 text-sm font-bold border border-gray-200 rounded-xl hover:border-orange-400 hover:text-orange-500 disabled:opacity-40 transition-all">
                        Next →
                    </button>
                </div>
            )}
        </div>
    );
};

/* ════════════════════════════════════
   MAIN PAGE
════════════════════════════════════ */
const TABS = [
    { key: 'shop',     label: 'Shop Details', icon: <ShopOutlined /> },
    { key: 'products', label: 'My Products',  icon: <TagOutlined />  },
];

export default function VendorEditPage() {
    const token = localStorage.getItem('token');
    const [activeTab, setActiveTab] = useState('shop');
    const [toast,     setToast]     = useState({ msg: '', type: '' });

    const showToast = (msg, type = 'success') => {
        setToast({ msg, type });
        setTimeout(() => setToast({ msg: '', type: '' }), 3000);
    };

    return (
        <div className="max-w-4xl mx-auto py-10 px-4 pb-20">
            <Toast toast={toast} />

            {/* Header */}
            <div className="mb-8">
                <p className="text-xs font-black text-orange-500 uppercase tracking-widest mb-1">— Vendor Panel</p>
                <h1 className="text-3xl font-black text-gray-800">Manage Your Store</h1>
                <p className="text-gray-400 mt-1 text-sm">Update your shop info and edit your product listings.</p>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 mb-8 bg-gray-100 p-1.5 rounded-2xl w-fit">
                {TABS.map(tab => (
                    <button key={tab.key} onClick={() => setActiveTab(tab.key)}
                        className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-black transition-all
                            ${activeTab === tab.key
                                ? 'bg-white text-orange-500 shadow-sm'
                                : 'text-gray-400 hover:text-gray-600'}`}>
                        {tab.icon} {tab.label}
                    </button>
                ))}
            </div>

            {/* Tab content */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 md:p-8">
                {activeTab === 'shop' && (
                    <ShopEditForm token={token} showToast={showToast} />
                )}
                {activeTab === 'products' && (
                    <ProductsEditPanel token={token} showToast={showToast} />
                )}
            </div>
        </div>
    );
}